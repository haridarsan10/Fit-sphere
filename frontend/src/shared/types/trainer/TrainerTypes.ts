
export type TrainerStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "SUSPENDED";

export interface Trainer {
  id: string;
  gym_id: string;
  account_id: string | null;

  first_name: string;
  last_name: string;
  email: string | null;
  phone: string;

  specializations: string[];
  experience_years: number;
  bio: string | null;

  status: TrainerStatus;

  joined_at: string;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
}
