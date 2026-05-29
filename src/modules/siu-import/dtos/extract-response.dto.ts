export class CandidateDto {
  raw_name: string;
  score: number | null;
  matched: boolean;
  subject_id: number | null;
  subject_name: string | null;
}

export class ExtractResponseDto {
  candidates: CandidateDto[];
}
