import { AudienceFiltersDto } from './audience-filters.dto';

export class SendEmailDto extends AudienceFiltersDto {
  subject: string;
  html_content: string;
  tipo: 'servicio' | 'promocional';
  dry_run?: boolean;
}
