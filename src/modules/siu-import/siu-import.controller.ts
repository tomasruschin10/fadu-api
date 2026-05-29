import {
  BadRequestException,
  Controller,
  ForbiddenException,
  Post,
  Request,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from 'src/controllers/auth/jwt-auth.guard';
import { SiuImportService } from './siu-import.service';

function getBetaUsers(): number[] {
  const raw = process.env.SIU_IMPORT_BETA_USERS ?? '';
  return raw
    .split(',')
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n));
}

const ALLOWED_MIME = /^image\/(jpeg|png|webp)$/;
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// TODO (Consentimiento — pendiente en app):
// Este endpoint NO debe llamarse en producción sin una pantalla previa de consentimiento
// en el cliente mobile. Esa pantalla debe mostrar:
//   - Que la imagen se procesa con OpenAI (servidores en Estados Unidos).
//   - Que la imagen NO se almacena: se descarta en memoria tras el procesamiento.
//   - Que se rechazan imágenes con datos de terceros (actas de examen con DNIs).
//   - Cómo el usuario puede eliminar los datos importados si lo solicita.
// El flujo mobile debe incluir un checkbox "Acepto" explícito y un botón
// "Continuar" deshabilitado hasta que el checkbox esté tildado.
@Controller('siu-import')
export class SiuImportController {
  constructor(private readonly siuImportService: SiuImportService) {}

  @Post('extract')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  async extract(
    @UploadedFile() file: Express.Multer.File,
    @Request() req: any,
  ) {
    if (!file) {
      throw new BadRequestException('Se requiere una imagen.');
    }
    if (!ALLOWED_MIME.test(file.mimetype)) {
      throw new BadRequestException(
        'Tipo de archivo no permitido. Usá JPEG, PNG o WebP.',
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      throw new BadRequestException('El archivo supera el máximo de 5MB.');
    }

    const { userId, facultyId } = req.user;

    const betaUsers = getBetaUsers();
    if (!betaUsers.includes(userId)) {
      throw new ForbiddenException(
        'Esta funcionalidad está en beta y no está disponible para tu cuenta todavía.',
      );
    }

    if (!facultyId) {
      throw new BadRequestException(
        'Tu perfil no tiene una facultad asignada. Configurala antes de importar materias del SIU.',
      );
    }

    return this.siuImportService.extract(file, userId, facultyId);
  }
}
