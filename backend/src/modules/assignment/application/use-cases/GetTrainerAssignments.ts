import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../../trainer/domain/repositories/TrainerRepository.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";

type GetTrainerAssignmentsInput = {
  gym_id: string,
  trainer_id: string,
  owner_id: string
}

export default class GetTrainerAssignments {
  constructor(
    private gymRepo: GymRepository,
    private trainerRepo: TrainerRepository,
    private assignmentRepo: TrainerClientAssignmentRepository,
  ) { }

  async execute(data: GetTrainerAssignmentsInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    const trainer = await this.trainerRepo.findByGymAndTrainerId(data.gym_id,data.trainer_id);

    if (!trainer) {
      throw new Error("Trainer not found in this gym.");
    }

    const assignments = await this.assignmentRepo.findByTrainerId(data.gym_id,data.trainer_id);


    return {
      gym_id: data.gym_id,
      trainer_id: data.trainer_id,
      total: assignments?.length, 
      assignments,
    };

  }
}