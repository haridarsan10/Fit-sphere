import { apiClient } from "@/services/apiClient";
import type { GetClientAssignmentHistoryResponse } from "@/shared/types/assignment/AssignmentTypes";

export const getClientAssignmentHistory = async(gym_id: string,client_id: string): Promise<GetClientAssignmentHistoryResponse> => {
  const response = await apiClient.get(`/assignment/${gym_id}/clients/${client_id}/assignments`);
  return response.data;
};
