import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../domain/repositories/TrainerRepository.js";

type UpdateTrainerInput = {
  gym_id: string;
  trainer_id: string;
  owner_id: string;
  first_name?: string;
  last_name?: string;
  email?: string | null;
  phone?: string;

  specializations?: string[];
  experience_years?: number
  bio?: string | null
}

export default class UpdateTrainer {
  constructor(
    private trainerRepo: TrainerRepository,
    private gymRepo: GymRepository
  ) { }

  async execute(data: UpdateTrainerInput) {

    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's trainers.");
    }

    const trainer = await this.trainerRepo.findByGymAndTrainerId(data.gym_id, data.trainer_id)

    if (!trainer) {
      throw new Error("Trainer not found.");
    }

    const updateData = {
      ...(data.first_name !== undefined && {
        first_name: data.first_name,
      }),
      ...(data.last_name !== undefined && {
        last_name: data.last_name,
      }),
      ...(data.email !== undefined && {
        email: data.email ?? null,
      }),
      ...(data.phone !== undefined && {
        phone: data.phone,
      }),
      ...(data.specializations !== undefined && {
        specializations: data.specializations,
      }),
      ...(data.experience_years !== undefined && {
        experience_years: data.experience_years,
      }),
      ...(data.bio !== undefined && {
        bio: data.bio,
      }),
    };

    trainer.updatePersonalInformation(updateData);

    const updatedTrainer = await this.trainerRepo.update(trainer)

    return updatedTrainer

  }
}