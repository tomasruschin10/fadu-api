import { CreateCampaignDto } from './create-campaign.dto';

export class UpdateCampaignDto implements Partial<CreateCampaignDto> {
  name?: string;
  channel?: 'push' | 'email' | 'both';
  tipo?: 'servicio' | 'promocional';
  trigger_type?: 'delay_after_signup' | 'inactivity' | 'fixed_date' | 'manual';
  trigger_value?: string;
  extra_filters?: Record<string, any>;
  push_title?: string;
  push_body?: string;
  push_deep_link?: string;
  email_subject?: string;
  email_html?: string;
  active?: boolean;
  max_sends_per_user?: number;
}
