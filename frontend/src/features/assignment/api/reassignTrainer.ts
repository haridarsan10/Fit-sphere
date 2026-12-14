import { apiClient } from "@/services/apiClient";
import type { ReassignAssignmentInput } from "@/shared/types/assignment/AssignmentTypes";
import type { TrainerClientAssignment } from "@/shared/types/assignment/AssignmentTypes";

export const reassignTrainer = async (gym_id: string,client_id: string,data: ReassignAssignmentInput): Promise<TrainerClientAssignment> => {
  const response = await apiClient.patch(`/assignment/${gym_id}/clients/${client_id}/reassign`,data);
  return response.data;
};