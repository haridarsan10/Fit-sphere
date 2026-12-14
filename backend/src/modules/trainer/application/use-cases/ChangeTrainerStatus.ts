
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";
import type { TrainerStatus } from "../../domain/entities/Trainer.js";

type ChangeTrainerStatusInput = {
  gym_id: string;
  trainer_id: string;
  owner_id: string;
  status: TrainerStatus;
};

export default class ChangeTrainerStatus {
  constructor(
    private gymRepo: GymRepository,
    private trainerRepo: TrainerRepository
  ) {}

  async execute(data: ChangeTrainerStatusInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error(
        "You are not authorized to manage this gym's trainer."
      );
    }

    const trainer = await this.trainerRepo.findByGymAndTrainerId(
      data.gym_id,
      data.trainer_id
    );

    if (!trainer) {
      throw new Error("Trainer not found.");
    }

    switch (data.status) {
      case "ACTIVE":
        trainer.activate();
        break;

      case "INACTIVE":
        trainer.deactivate();
        break;

      case "SUSPENDED":
        trainer.suspend();
        break;

      default:
        throw new Error("Invalid trainer status.");
    }

    const updatedTrainer = await this.trainerRepo.update(trainer);

    return updatedTrainer
  }
}
