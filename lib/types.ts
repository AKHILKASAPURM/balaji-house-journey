export type Answers = Record<string, string | string[] | boolean | File[] | Record<string,string>>;
export type LeadClass = 'Hot' | 'Warm' | 'Nurture';
export type CrmStage = 'New' | 'Contacted' | 'Consultation Booked' | 'Site Visit' | 'Proposal' | 'Won' | 'Lost';

export type Brief = {
  id: string; createdAt: string; updatedAt: string; completed?: boolean; answers: Answers;
  name?: string; mobile?: string; email?: string; consent?: boolean; score?: number; classification?: LeadClass;
  flags?: string[]; crmStage?: CrmStage; followUp?: string; notes?: string; shareToken?: string; shareRevoked?: boolean; manageToken?: string;
};

export type Question = { id: string; label: string; type: 'single' | 'multi' | 'text' | 'location' | 'upload' | 'priority'; required?: boolean; options?: string[]; max?: number; helper?: string };
export type Stage = { title: string; guide: string; questions: Question[] };
