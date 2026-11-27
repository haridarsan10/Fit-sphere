import { apiClient } from "@/services/apiClient"
import type { Gym } from "@/shared/types/gym/GymTypes"

export const getGymByIdAdmin = async (gymId:string):Promise<Gym>=>{
  const response=await apiClient.get(`/admin/gyms/${gymId}`)
  return response.data
}