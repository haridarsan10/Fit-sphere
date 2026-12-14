import { apiClient } from "@/services/apiClient";

export const deleteClient = async(gym_id: string,client_id: string):Promise<void> => {
  await apiClient.delete(`/client/${gym_id}/clients/${client_id}`);
};