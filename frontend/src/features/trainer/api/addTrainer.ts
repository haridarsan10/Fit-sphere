import { apiClient } from "@/services/apiClient"
import type { AddTrainerInput } from "@/shared/types/trainer/TrainerApiTypes"
import type { Trainer } from "@/shared/types/trainer/TrainerTypes"

export const  addTrainer=async(data:AddTrainerInput):Promise<Trainer>=>{
  console.log(data)
  const response = await apiClient.post("/trainer/addTrainer",data)
  return response.data
}