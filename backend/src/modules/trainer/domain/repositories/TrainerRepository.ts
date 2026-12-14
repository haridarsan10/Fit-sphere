import Trainer from "../entities/Trainer.js";

export default interface TrainerRepository {
  create(trainer: Trainer): Promise<Trainer>;
  findById(id: string): Promise<Trainer | null>;
  findByAccountId(account_id: string): Promise<Trainer[]>;
  findByGymId(gym_id: string): Promise<Trainer[]>;
  findByGymAndTrainerId(gym_id: string,client_id: string): Promise<Trainer | null>;
  findByGymAndEmail(gym_id: string,email: string): Promise<Trainer | null>;
  update(trainer: Trainer): Promise<Trainer>;
  delete(id: string): Promise<void>;
  countByGymId(gym_id: string): Promise<number>;
}
