import { apiClient } from "@/services/apiClient"
import type { GetGymsResponse } from "@/shared/types/gym/GymApiTypes"

export const allGyms=async(): Promise<GetGymsResponse>=>{
  const response = await apiClient.get<GetGymsResponse>('/admin/gyms')
  return response.data
}