import { apiClient } from "@/services/apiClient"

export const approveGym = async(gymId:string):Promise<void>=>{
  const response= await apiClient.patch(`/gyms/${gymId}/approve`)
  return response.data
}