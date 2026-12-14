import { apiClient } from "@/services/apiClient"
import type { GetClientsResponse } from "@/shared/types/client/ClientApiTypes"

export const getClients=async (gym_id:string):Promise<GetClientsResponse>=>{
  const response=await apiClient.get(`client/${gym_id}/clients`)
  return response.data
}