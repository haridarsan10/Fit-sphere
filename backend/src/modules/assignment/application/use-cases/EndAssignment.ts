
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";

type EndAssignmentInput = {
  gym_id: string;
  assignment_id: string;
  owner_id: string;
};

export default class EndAssignment {
  constructor(
    private trainerClientAssignmentRepo: TrainerClientAssignmentRepository,
    private gymRepo: GymRepository
  ) {}

  async execute(data: EndAssignmentInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    const assignment =await this.trainerClientAssignmentRepo.findByGymAndAssignmentId(data.gym_id,data.assignment_id);

    if (!assignment) {
      throw new Error("Assignment not found.");
    }

    assignment.end();

    return await this.trainerClientAssignmentRepo.update(assignment);
  }
}
