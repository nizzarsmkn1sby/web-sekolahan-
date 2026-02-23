export interface Tenant {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    npsn: string;
    school_type: string;
    accreditation: string;
    principal_name: string;
    description: string;
    logo_path: string | null;
    banner_path: string | null;
}

export interface SchoolProfile {
    vision: string;
    mission: string;
    video_url: string | null;
    welcome_message: string | null;
    welcome_image_path: string | null;
}

export interface Major {
    id: number;
    name: string;
    code: string;
    description: string | null;
    image_path: string | null;
}

export interface News {
    id: number;
    title: string;
    slug: string;
    summary: string;
    content: string;
    image_path: string | null;
    published_at: string;
}

export interface RegistrationWave {
    id: number;
    name: string;
    wave_number: number;
    start_date: string;
    end_date: string;
    announcement_date: string;
    registration_fee: number;
    is_active: boolean;
}
