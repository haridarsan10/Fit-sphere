import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type ClientRepository from "../../domain/repositories/ClientRepository.js";

type updateClientInput={
  gym_id:string;
  client_id:string;
  owner_id:string;
  first_name?: string;
  last_name?: string;
  email?: string | null;
  phone?: string;
  date_of_birth?: Date | null;
  gender?: string | null;
  emergency_contact?: {
    name: string;
    relationship: string;
    phone: string;
  } | null;
}

export default class UpdateClient{
  constructor(
    private clientRepo:ClientRepository,
    private gymRepo:GymRepository
  ){}

  async execute(data:updateClientInput){
    
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to access this gym's clients.");
    }

    const client=await this.clientRepo.findByGymAndClientId(data.gym_id,data.client_id)

    if (!client) {
      throw new Error("Client not found.");
    }

    if(
      data.first_name !==undefined||
      data.last_name !==undefined ||
      data.email !==undefined ||
      data.phone !==undefined ||
      data.date_of_birth !==undefined ||
      data.gender !==undefined 
    ){
      client.updatePersonalInformation(
        data.first_name ?? client.first_name,
        data.last_name ?? client.last_name,
        data.email !== undefined ? data.email : client.email,
        data.phone ?? client.phone,
        data.date_of_birth ?? client.date_of_birth,
        data.gender !==undefined?data.gender:client.gender
      )
    }

    if(data.emergency_contact !==undefined){
      client.updateEmergencyContact(data.emergency_contact)
    }

    const updatedClient=await this.clientRepo.update(client)

    return updatedClient

  }
}