import { apiClient } from "@/services/apiClient"
import type { AddClientInput } from "@/shared/types/client/ClientApiTypes"
import type{ Client } from "@/shared/types/client/ClientTypes"

export  const addClient=async(data:AddClientInput):Promise<Client>=>{
  const response= await apiClient.post('/client/addClient',data)
  return response.data
}