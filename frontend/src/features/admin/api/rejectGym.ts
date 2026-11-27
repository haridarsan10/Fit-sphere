import { apiClient } from "@/services/apiClient"

export const rejectGym = async(gymId:string):Promise<void>=>{
  const response= await apiClient.patch(`/gyms/${gymId}/reject`)
  return response.data
}