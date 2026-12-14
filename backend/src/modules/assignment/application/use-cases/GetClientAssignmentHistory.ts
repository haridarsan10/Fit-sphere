
import type ClientRepository from "../../../client/domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";

type GetClientAssignmentHistoryInput = {
  gym_id: string;
  client_id: string;
  owner_id: string;
};

export default class GetClientAssignmentHistory {
  constructor(
    private trainerClientAssignmentRepo: TrainerClientAssignmentRepository,
    private gymRepo: GymRepository,
    private clientRepo: ClientRepository
  ) {}

  async execute(data: GetClientAssignmentHistoryInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    const client = await this.clientRepo.findByGymAndClientId(data.gym_id,data.client_id);

    if (!client) {
      throw new Error("Client not found in this gym.");
    }

    const assignments =await this.trainerClientAssignmentRepo.findByClientId(data.gym_id,data.client_id);

    return {
      gym_id: data.gym_id,
      client_id: data.client_id,
      total: assignments?.length,
      assignments,
    };
  }
}
