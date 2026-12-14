export type AssignmentStatus = "ACTIVE" | "ENDED";

export interface CreateAssignmentInput {
  client_id: string;
  trainer_id: string;
}

export interface ReassignAssignmentInput {
  new_trainer_id: string;
}

export interface TrainerClientAssignment {
  id: string;
  gym_id: string;
  trainer_id: string;
  client_id: string;
  status: AssignmentStatus;
  assigned_at: string;
  ended_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface GetClientAssignmentHistoryResponse {
  gym_id: string;
  client_id: string;
  total: number;
  assignments: TrainerClientAssignment[];
}

export interface GetTrainerAssignmentsResponse {
  gym_id: string;
  trainer_id: string;
  total: number;
  assignments: TrainerClientAssignment[];
}

