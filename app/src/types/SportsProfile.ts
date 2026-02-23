export interface SportsAchievement {
    id: string;
    title: string;
    competitionLevel: string;
    eventName: string;
    year: number;
    role?: string;
    result?: string;
    proofMedia?: string;
}

export interface SportsQualification {
    id: string;
    type: 'EDUCATION' | 'CERTIFICATION';
    title: string;
    institution: string;
    field?: string;
    duration?: string;
    status?: string;
    licenseLevel?: string;
    validityPeriod?: string;
}

export interface TrainingHistory {
    id: string;
    entityName: string;
    organization?: string;
    location?: string;
    period?: string;
    specialization?: string;
    role?: string;
    isCurrent: boolean;
}

export interface RecruitmentStatus {
    id: string;
    isOpenToTrials: boolean;
    isOpenToScholarships: boolean;
    isOpenToClubs: boolean;
    isOpenToSponsorships: boolean;
    isOpenToHiring: boolean;
    isOpenToContracts: boolean;
    isOpenToAcademies: boolean;
    isOpenToCamps: boolean;
    isRelocationWilling: boolean;
    preferredRegions?: string;
    preferredRoles?: string;
}

export interface SportsReview {
    id: string;
    reviewerName: string;
    reviewerRole: string;
    eventContext?: string;
    rating?: number;
    feedback: string;
    status: 'PENDING' | 'APPROVED' | 'REJECTED';
    reviewerVerified: boolean;
    createdAt: string;
}

export interface SportsProfile {
    id: string;
    sportsId: string;
    name: string;
    role: string; // ATHLETE, TRAINER
    sport?: string;
    profession?: string;
    location?: string;
    image?: string;
    email?: string;
    phone?: string;
    age?: number;
    height?: string;
    weight?: string;
    qualifications?: string; // legacy field
    certificates?: string;   // legacy field

    // New nested fields
    achievements?: SportsAchievement[];
    qualificationsList?: SportsQualification[];
    trainingHistory?: TrainingHistory[];
    recruitmentStatus?: RecruitmentStatus;
    reviews?: SportsReview[];
}
