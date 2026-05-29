import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import * as config from 'config';
import { SubjectRepository } from 'src/modules/database/repositories/subjectRepository.service';
import { SiuImportUsageService } from './siu-import-usage.service';
import { ExtractResponseDto } from './dtos/extract-response.dto';

const OPENAI_URL = 'https://api.openai.com/v1/chat/completions';
const VISION_MODEL = 'gpt-4o';

const SIU_SYSTEM_PROMPT = `You are a data extraction assistant. Your ONLY job is to read screenshots of the SIU Guaraní academic system used at Argentine universities, and extract structured data from them.

Output ONLY a valid JSON object — no markdown fences, no explanation, no text outside the JSON.`;

const SIU_USER_PROMPT = `Analyze the image and return exactly this JSON structure:

{
  "document_type": "plan_de_estudio" | "otro",
  "materias": [
    {
      "raw_name": "BASES DE DATOS (60501)",
      "siu_code": "60501",
      "score": 8,
      "score_letters": "Ocho"
    }
  ]
}

RULES — follow them strictly:

1. DOCUMENT TYPE:
   - Set "document_type": "plan_de_estudio" ONLY if the image clearly shows a single student's
     own academic record from SIU Guaraní: a list of their own approved subjects with grades.
   - Set "document_type": "otro" if:
     * The image contains DNI numbers, or multiple people's names in the same table —
       document_type is ALWAYS "otro", regardless of any other content.
     * The image is an acta de examen or any document showing exam session records
       of multiple students.
     * The image is not from SIU Guaraní at all (wrong system, chat screenshot, document, etc).
     * The image is too blurry or low-resolution to read reliably.
     * The image is blank, unreadable, or contains no structured academic data.
   - In all cases where document_type is "otro", return materias: [].
     Do not attempt to extract anything.

2. SUBJECT EXTRACTION (only when document_type is "plan_de_estudio"):
   - Include ONLY subjects that have a visible numeric grade (integers 1–10).
   - SKIP any subject where the grade column is empty, shows "Ausente", "Regular",
     "Cursando", "En curso", or any non-numeric value.
   - raw_name: the full text as it appears in the image for that row (name + code if together).
   - siu_code: the numeric subject code alone (e.g. "60501"), or null if not visible.
   - score: the numeric grade as an integer, or null if unreadable.
   - score_letters: the grade written in Spanish words (e.g. "Ocho"), or null if not visible.
   - Correct common Spanish encoding artifacts: "Ã¡"→"á", "Ã±"→"ñ", "Ã©"→"é", etc.
   - If a field is genuinely unreadable after correction attempts, use null — do not guess.

3. WHEN document_type IS "otro": return materias: [].`;

function normalizeName(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')  // strip accent combining chars
    .replace(/\(.*?\)/g, '')           // remove parenthesized content (e.g. SIU codes)
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

@Injectable()
export class SiuImportService {
  constructor(
    private readonly subjectRepository: SubjectRepository,
    private readonly usageService: SiuImportUsageService,
  ) {}

  async extract(
    file: Express.Multer.File,
    userId: number,
    facultyId: number,
  ): Promise<ExtractResponseDto> {
    // Check rate limits before touching OpenAI
    await this.usageService.checkLimits(userId);

    // Build base64 data URL — image never leaves the process boundary to storage
    const base64 = file.buffer.toString('base64');
    const dataUrl = `data:${file.mimetype};base64,${base64}`;

    // Call GPT-4o Vision — any successful response (even document_type "otro") counts as usage
    const extracted = await this.callVision(dataUrl);

    // Increment usage after a successful OpenAI call (not in finally — errors don't count)
    await this.usageService.incrementUsage(userId);

    if (extracted.document_type !== 'plan_de_estudio') {
      throw new BadRequestException(
        'La imagen no parece un plan de estudio del SIU. Subí la captura correcta.',
      );
    }

    // Load only subjects for this faculty
    const subjects = await this.subjectRepository.getManyByFaculty(facultyId);

    // Build normalized name → { id, name } lookup map
    const subjectMap = new Map<string, { id: number; name: string }>();
    for (const s of subjects) {
      subjectMap.set(normalizeName(s.name), { id: s.id, name: s.name });
    }

    // Match each extracted materia against the catalog
    const candidates = (extracted.materias ?? []).map((m: any) => {
      const normalizedRaw = normalizeName(m.raw_name ?? '');
      const match = subjectMap.get(normalizedRaw);
      return {
        raw_name: m.raw_name ?? null,
        score: m.score ?? null,
        matched: !!match,
        subject_id: match?.id ?? null,
        subject_name: match?.name ?? null,
      };
    });

    return { candidates };
  }

  private async callVision(
    imageUrl: string,
  ): Promise<{ document_type: string; materias: any[] }> {
    const apiKey =
      (config.get('openai.apiKey') as string) || process.env.OPENAI_API_KEY;
    if (!apiKey) {
      throw new InternalServerErrorException('AI service not configured');
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60_000);

    let response: Response;
    try {
      response = await fetch(OPENAI_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: VISION_MODEL,
          max_tokens: 2048,
          messages: [
            { role: 'system', content: SIU_SYSTEM_PROMPT },
            {
              role: 'user',
              content: [
                { type: 'image_url', image_url: { url: imageUrl } },
                { type: 'text', text: SIU_USER_PROMPT },
              ],
            },
          ],
        }),
        signal: controller.signal,
      });
      clearTimeout(timer);
    } catch (e: any) {
      clearTimeout(timer);
      console.error('[siu-import] OpenAI network error:', e?.message);
      throw new InternalServerErrorException(
        'Error al conectar con el servicio de IA.',
      );
    }

    let data: any;
    try {
      data = await response.json();
    } catch {
      throw new InternalServerErrorException(
        'Respuesta inválida del servicio de IA.',
      );
    }

    if (!response.ok || data?.error) {
      console.error('[siu-import] OpenAI error:', data?.error?.message);
      throw new InternalServerErrorException(
        'Error al procesar la imagen con IA.',
      );
    }

    const raw: string = data?.choices?.[0]?.message?.content ?? '';
    try {
      return JSON.parse(raw);
    } catch {
      console.error('[siu-import] GPT response not valid JSON:', raw);
      throw new InternalServerErrorException(
        'El servicio de IA devolvió una respuesta inesperada.',
      );
    }
  }
}
