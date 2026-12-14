
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";

type GetAssignmentsInput = {
  gym_id: string;
  owner_id: string;
};

export default class GetAssignments {
  constructor(
    private trainerClientAssignmentRepo: TrainerClientAssignmentRepository,
    private gymRepo: GymRepository
  ) {}

  async execute(data: GetAssignmentsInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    const assignments=await this.trainerClientAssignmentRepo.findByGymId(data.gym_id);

    return {
      gym_id: data.gym_id,
      total: assignments.length,
      assignments,
    };
  }
}
