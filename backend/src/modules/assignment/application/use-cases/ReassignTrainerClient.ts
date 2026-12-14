
import type ClientRepository from "../../../client/domain/repositories/ClientRepository.js";
import type GymRepository from "../../../gym/domain/repositories/GymRepository.js";
import type TrainerRepository from "../../../trainer/domain/repositories/TrainerRepository.js";
import TrainerClientAssignment from "../../domain/entites/TrainerClientAssignment.js";
import type TrainerClientAssignmentRepository from "../../domain/repositories/TrainerClientAssignmentRepository.js";
import { v4 as uuidv4 } from "uuid";

type ReassignTrainerClientInput = {
  gym_id: string;
  client_id: string;
  new_trainer_id: string;
  owner_id: string;
};

export default class ReassignTrainerClient {
  constructor(
    private assignmentRepo: TrainerClientAssignmentRepository,
    private gymRepo: GymRepository,
    private trainerRepo: TrainerRepository,
    private clientRepo: ClientRepository
  ) {}

  async execute(data: ReassignTrainerClientInput) {
    const gym = await this.gymRepo.findById(data.gym_id);

    if (!gym) {
      throw new Error("Gym not found.");
    }

    if (gym.owner_id !== data.owner_id) {
      throw new Error("You are not authorized to manage this gym.");
    }

    if (gym.status !== "ACTIVE") {
      throw new Error("Gym is not active.");
    }

    const client = await this.clientRepo.findByGymAndClientId(data.gym_id,data.client_id);

    if (!client) {
      throw new Error("Client not found.");
    }

    if (client.status !== "ACTIVE") {
      throw new Error("Client is not active.");
    }

    const trainer = await this.trainerRepo.findByGymAndTrainerId(data.gym_id,data.new_trainer_id);

    if (!trainer) {
      throw new Error("Trainer not found.");
    }

    if (trainer.status !== "ACTIVE") {
      throw new Error("Trainer is not active.");
    }

    const currentAssignment = await this.assignmentRepo.findActiveByClientId(data.gym_id,data.client_id);

    if (!currentAssignment) {
      throw new Error("Client does not have an active trainer assignment.");
    }

    if (currentAssignment.trainer_id === data.new_trainer_id) {
      throw new Error("Client is already assigned to this trainer.");
    }

    currentAssignment.end();

    await this.assignmentRepo.update(currentAssignment);

    const newAssignment = new TrainerClientAssignment({
      id: uuidv4(),
      gym_id: data.gym_id,
      client_id: data.client_id,
      trainer_id: data.new_trainer_id,
    });

    const createdAssignment = await this.assignmentRepo.create(newAssignment);

    return {
      previousAssignment: currentAssignment,
      newAssignment: createdAssignment,
    };
  }
}
