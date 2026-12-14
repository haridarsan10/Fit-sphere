import { apiClient } from "@/services/apiClient"
import type { Client } from "@/shared/types/client/ClientTypes";

export const getClientById = async (gym_id: string,client_id: string): Promise<Client> => {
  const response = await apiClient.get<Client>(`/client/${gym_id}/clients/${client_id}`);
  return response.data;
};

