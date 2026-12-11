import type ClientRepository from "../../../client/domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../../trainer/domain/repositories/TrainerRepository.js";
import TrainerClientAssignment from "../../domain/entites/TrainerClientAssignment.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";
import { v4 as uuidv4 } from "uuid";


type CreateAssignmentInput = {
  gym_id: string;
  client_id: string;
  trainer_id: string;
  owner_id: string;
};

export default class CreateTrainerClientAssignment{
  constructor(
    private trainerClientAssignmentRepo:TrainerClientAssignmentRepository,
    private gymRepo:GymRepository,
    private trainerRepo:TrainerRepository,
    private clientRepo:ClientRepository
  ){}

  async execute(data:CreateAssignmentInput){
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    if (gym.status !== "ACTIVE") {
      throw new Error("Gym is not active");
    }

    const client = await this.clientRepo.findByGymAndClientId(data.gym_id,data.client_id)

    if(!client){
      throw new Error("Client not found");
    }

    if (client.status !== "ACTIVE") {
      throw new Error("Client is not active.");
    }


    const trainer= await this.trainerRepo.findByGymAndTrainerId(data.gym_id,data.trainer_id)

    if(!trainer){
      throw new Error("Trainer not found");
    }

    if (trainer.status !== "ACTIVE") {
      throw new Error("Trainer is not active.");
    }

    const currentAssignment=await this.trainerClientAssignmentRepo.findActiveByClientId(data.gym_id,data.client_id)

    if(currentAssignment){
      throw new Error('Client already assigned to a trainer in this gym')
    }

    const assignment=new TrainerClientAssignment({
      id: uuidv4(),
      gym_id: data.gym_id,
      client_id: data.client_id,
      trainer_id: data.trainer_id,
    })

    return await this.trainerClientAssignmentRepo.create(assignment)
  }
}