import { AudienceFiltersDto } from './audience-filters.dto';

export class SendPushDto extends AudienceFiltersDto {
  title: string;
  body: string;
  deep_link?: string;
  dry_run?: boolean;
}
