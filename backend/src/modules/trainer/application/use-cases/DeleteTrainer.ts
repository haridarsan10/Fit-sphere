import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";

type deleteTrainerInput={
  gym_id:string,
  trainer_id:string,
  owner_id:string
}

export default class DeleteTrainer{
  constructor(
    private gymRepo:GymRepository,
    private trainerRepo:TrainerRepository
  ){}

  async execute(data:deleteTrainerInput){
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's trainers.");
    }

    const trainer=await this.trainerRepo.findByGymAndTrainerId(data.gym_id,data.trainer_id)

    if(!trainer){
      throw new Error('Trainer not found')
    }

    await this.trainerRepo.delete(trainer.id)

    return {message: "Trainer deleted successfully."}
  }
}