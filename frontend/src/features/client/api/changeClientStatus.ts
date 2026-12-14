import type { ChangeClientStatusInput } from "@/shared/types/client/ClientApiTypes";
import { apiClient } from "@/services/apiClient";
import type { Client } from "@/shared/types/client/ClientTypes";

export const changeClientStatus = async (gymId: string,clientId: string,data: ChangeClientStatusInput):Promise<Client> => {
  const response = await apiClient.patch<Client>(`/client/${gymId}/clients/${clientId}/status`,data);
  return response.data;
};
