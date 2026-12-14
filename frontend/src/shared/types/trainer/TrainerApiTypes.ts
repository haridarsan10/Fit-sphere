
import type { Trainer, TrainerStatus } from "./TrainerTypes";

export interface AddTrainerInput {
  gym_id: string;
  first_name: string;
  last_name: string;
  email?: string | null;
  phone: string;
  specializations: string[];
  experience_years: number;
  bio?: string | null;
}

export interface UpdateTrainerInput {
  first_name?: string;
  last_name?: string;
  email?: string | null;
  phone?: string;
  specializations?: string[];
  experience_years?: number;
  bio?: string | null;
}

export interface ChangeTrainerStatusInput {
  status: TrainerStatus;
}

export interface GetTrainersResponse {
  gym_id: string;
  total: number;
  trainers: Trainer[];
}
