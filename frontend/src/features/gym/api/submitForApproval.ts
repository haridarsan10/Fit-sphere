import { apiClient } from "@/services/apiClient"

export const submitForApproval=async(gymId:string):Promise<void>=>{
  const response= await apiClient.post(`/gym/${gymId}/approval`)
  return response.data
}