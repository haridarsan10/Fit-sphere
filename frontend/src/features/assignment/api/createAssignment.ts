import { apiClient } from "@/services/apiClient";
import type { TrainerClientAssignment,CreateAssignmentInput} from "@/shared/types/assignment/AssignmentTypes";

export const createAssignment = async (gym_id: string,data: CreateAssignmentInput): Promise<TrainerClientAssignment> => {
  const response = await apiClient.post(`/assignment/${gym_id}/assignments`,data);
  return response.data;
};
