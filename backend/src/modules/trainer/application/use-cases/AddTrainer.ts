import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import Trainer from "../../domain/entities/Trainer.js";
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";
import { v4 as uuidv4 } from "uuid";


type AddTrainerInput={
  gym_id: string;
  owner_id: string;

  first_name: string;
  last_name: string;
  email?: string | null;
  phone: string;

  specializations: string[];
  experience_years: number;
  bio?: string | null;
}


export default class AddTrainer{
 constructor(
  private trainerRepo:TrainerRepository,
  private gymRepo:GymRepository
 ){} 

  async execute(data:AddTrainerInput){
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    if (gym.status !== "ACTIVE") {
      throw new Error("Trainers can only be added to active gyms.");
    }

    const currentTrainerCount=await this.trainerRepo.countByGymId(data.gym_id)

    if (currentTrainerCount >= gym.max_trainers) {
      throw new Error("Gym trainer capacity has been reached.");
    }

    if (data.email?.trim()) {
      const existingTrainer=await this.trainerRepo.findByGymAndEmail(data.gym_id,data.email.trim());

      if (existingTrainer) {
        throw new Error("A Trainer with this email already exists in this gym.");
      }
    }

    const trainer=new Trainer({
      id: uuidv4(),
      gym_id: data.gym_id,
      account_id: null,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email ?? null,
      phone: data.phone,
      specializations:data.specializations,
      experience_years:data.experience_years,
      bio:data.bio ?? null
    })

    await this.trainerRepo.create(trainer)

    return{
      trainerId:trainer.id
    }
  }
}