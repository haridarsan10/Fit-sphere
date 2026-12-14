import { apiClient } from "@/services/apiClient";
import type { TrainerClientAssignment } from "@/shared/types/assignment/AssignmentTypes";

export const endAssignment = async (gym_id: string,assignment_id: string): Promise<TrainerClientAssignment> => {
  const response = await apiClient.patch(`/assignment/${gym_id}/assignments/${assignment_id}/end`);
  return response.data;
};