
import Client from "../entities/Client.js";

export default interface ClientRepository {
  create(client: Client): Promise<Client>;
  findById(id: string): Promise<Client | null>;
  findByAccountId(account_id: string): Promise<Client[]>;
  findByGymId(gym_id: string): Promise<Client[]>;
  findByGymAndClientId(gym_id: string,client_id: string): Promise<Client | null>;
  findByGymAndEmail(gym_id: string,email: string): Promise<Client | null>;
  update(client: Client): Promise<Client>;
  delete(id: string): Promise<void>;
  countByGymId(gym_id: string): Promise<number>;
}
