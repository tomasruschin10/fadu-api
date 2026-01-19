export interface opinionBody {
    title: string;
    anonymous: number;
    description: string;
    professor: string;
    currentSchoolYear: string;
} 

export interface OpinionQueryParams {
    page: string;
    per_page: string;
    tags: any;
    student_id: string;
    subject_id: string;
    limit: string;
    offset: string;
    search: string;
    career_id: string | null;
    startDate?: string;
    endDate?: string;
    faculty_id?: string;
    filter?: string;
}
