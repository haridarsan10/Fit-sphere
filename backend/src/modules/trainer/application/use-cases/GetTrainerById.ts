
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";

type GetTrainerByIdInput = {
  gym_id: string;
  trainer_id: string;
  owner_id: string;
};

export default class GetTrainerById {
  constructor(
    private trainerRepo: TrainerRepository,
    private gymRepo: GymRepository
  ) {}

  async execute(data: GetTrainerByIdInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's trainers.");
    }

    const trainer = await this.trainerRepo.findByGymAndTrainerId(
      data.gym_id,
      data.trainer_id
    );

    if (!trainer) {
      throw new Error("Trainer not found.");
    }

    return trainer;
  }
}
