import { FacultyChangeRequestStatus } from '../enum/status.enum';

export interface PayloadFacultyChangeRequest {
  user_id: number;
  current_faculty_id: number;
  requested_faculty_id: number;
  reason?: string;
  status?: FacultyChangeRequestStatus;
}

export interface PayloadUpdateFacultyChangeRequest {
  status?: FacultyChangeRequestStatus;
  reason?: string;
}