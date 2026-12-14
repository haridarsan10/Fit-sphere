import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";

type GetTrainersInput={
  gym_id: string;
  owner_id: string
}

export default class GetTrainers{
  constructor(
    private trainerRepo:TrainerRepository,
    private gymRepo:GymRepository
  ){}

  async execute(data:GetTrainersInput){
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's trainers.");
    }

    const trainers=await this.trainerRepo.findByGymId(data.gym_id)

    return{
      gym_id:data.gym_id,
      total:trainers.length,
      trainers
    }
  }
}