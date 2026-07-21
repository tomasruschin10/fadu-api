export class CreateCampaignDto {
  name: string;
  channel: 'push' | 'email' | 'both';
  tipo: 'servicio' | 'promocional';
  trigger_type: 'delay_after_signup' | 'inactivity' | 'fixed_date' | 'manual';
  trigger_value?: string;       // hours (delay_after_signup), days (inactivity), YYYY-MM-DD (fixed_date)
  extra_filters?: Record<string, any>; // AudienceFiltersDto shape
  push_title?: string;
  push_body?: string;
  push_deep_link?: string;
  email_subject?: string;
  email_html?: string;
  active?: boolean;
  max_sends_per_user?: number;
}
