export class AudienceFiltersDto {
  faculty_id?: number[];
  career_id?: number[];
  days_since_last_login_min?: number;
  days_since_last_login_max?: number;
  marketing_consent?: boolean;
  has_device_token?: boolean;
  is_visible?: boolean;
  created_at_from?: string; // ISO date string
  created_at_to?: string;   // ISO date string
}
