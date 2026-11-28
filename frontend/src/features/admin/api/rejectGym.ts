import { apiClient } from "@/services/apiClient"

export const rejectGym = async(gymId:string,reason:string):Promise<void>=>{
  const response= await apiClient.patch(`/admin/gyms/${gymId}/reject`,{reason})
  return response.data
}