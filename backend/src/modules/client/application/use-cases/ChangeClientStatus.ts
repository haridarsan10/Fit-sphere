
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type ClientRepository from "../../domain/repositories/ClientRepository.js";
import type { ClientStatus } from "../../domain/entities/Client.js";

type ChangeClientStatusInput = {
  gym_id: string;
  client_id: string;
  owner_id: string;
  status: ClientStatus;
};

export default class ChangeClientStatus {
  constructor(
    private gymRepo: GymRepository,
    private clientRepo: ClientRepository
  ) {}

  async execute(data: ChangeClientStatusInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error(
        "You are not authorized to manage this gym's clients."
      );
    }

    const client = await this.clientRepo.findByGymAndClientId(
      data.gym_id,
      data.client_id
    );

    if (!client) {
      throw new Error("Client not found.");
    }

    switch (data.status) {
      case "ACTIVE":
        client.activate();
        break;

      case "INACTIVE":
        client.deactivate();
        break;

      case "SUSPENDED":
        client.suspend();
        break;

      default:
        throw new Error("Invalid client status.");
    }

    const updatedClient = await this.clientRepo.update(client);

    return updatedClient
  }
}
