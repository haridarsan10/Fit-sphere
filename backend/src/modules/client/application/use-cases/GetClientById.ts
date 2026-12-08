
import type ClientRepository from "../../domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";

type GetClientByIdInput = {
  gym_id: string;
  client_id: string;
  owner_id: string;
};

export default class GetClientById {
  constructor(
    private clientRepository: ClientRepository,
    private gymRepository: GymRepository
  ) {}

  async execute(data: GetClientByIdInput) {
    const gym = await this.gymRepository.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's clients.");
    }

    const client = await this.clientRepository.findByGymAndClientId(
      data.gym_id,
      data.client_id
    );

    if (!client) {
      throw new Error("Client not found.");
    }

    return client;
  }
}
