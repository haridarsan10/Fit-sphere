import { apiClient } from "@/services/apiClient";
import type { UpdateClientInput } from "@/shared/types/client/ClientApiTypes";
import type { Client } from "@/shared/types/client/ClientTypes";

export const updateClient = async(gym_id: string,client_id: string,data: UpdateClientInput):Promise<Client>=>{
  const response = await apiClient.patch<Client>(`/client/${gym_id}/clients/${client_id}`,data);
  return response.data;
};

