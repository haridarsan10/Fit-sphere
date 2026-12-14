import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type ClientRepository from "../../domain/repositories/ClientRepository.js";

type deleteClientInput={
  gym_id:string,
  client_id:string,
  owner_id:string
}

export default class DeleteClient{
  constructor(
    private gymRepo:GymRepository,
    private clientRepo:ClientRepository
  ){}

  async execute(data:deleteClientInput){
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's clients.");
    }

    const client=await this.clientRepo.findByGymAndClientId(data.gym_id,data.client_id)

    if(!client){
      throw new Error('Client not found')
    }

    await this.clientRepo.delete(client.id)

    return {message: "Client deleted successfully."}
  }
}