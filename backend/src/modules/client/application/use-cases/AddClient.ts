
import Client from "../../domain/entities/Client.js";
import type ClientRepository from "../../domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import { v4 as uuidv4 } from "uuid";

type AddClientInput = {
  gym_id: string;
  owner_id: string;

  first_name: string;
  last_name: string;
  email?: string | null;
  phone: string;

  date_of_birth?: Date | null;
  gender?: string | null;

  emergency_contact?: {
    name: string;
    relationship: string;
    phone: string;
  } | null;
};

export default class AddClient {
  constructor(
    private clientRepository: ClientRepository,
    private gymRepository: GymRepository
  ) {}

  async execute(data: AddClientInput) {
    const gym = await this.gymRepository.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    if (gym.status !== "ACTIVE") {
      throw new Error("Clients can only be added to active gyms.");
    }

    const currentMemberCount=await this.clientRepository.countByGymId(data.gym_id);

    if (currentMemberCount >= gym.max_members) {
      throw new Error("Gym member capacity has been reached.");
    }

    if (data.email?.trim()) {
      const existingClient=await this.clientRepository.findByGymAndEmail(data.gym_id,data.email.trim());

      if (existingClient) {
        throw new Error("A client with this email already exists in this gym.");
      }
    }

    const client = new Client({
      id: uuidv4(),
      gym_id: data.gym_id,
      account_id: null,
      first_name: data.first_name,
      last_name: data.last_name,
      email: data.email ?? null,
      phone: data.phone,
      date_of_birth: data.date_of_birth ?? null,
      gender: data.gender ?? null,
      emergency_contact: data.emergency_contact ?? null,
    });

    await this.clientRepository.create(client);

    return {
      clientId: client.id,
    };
  }
}
