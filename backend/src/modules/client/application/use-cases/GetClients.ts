
import type ClientRepository from "../../domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";

type GetClientsInput = {
  gym_id: string;
  owner_id: string;
};

export default class GetClients {
  constructor(
    private clientRepository: ClientRepository,
    private gymRepository: GymRepository
  ) {}

  async execute(data: GetClientsInput) {
    const gym = await this.gymRepository.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's clients.");
    }

    const clients = await this.clientRepository.findByGymId(data.gym_id);

    return {
      gym_id: data.gym_id,
      total: clients.length,
      clients
    };
  }
}
