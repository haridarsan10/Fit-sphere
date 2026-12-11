import type TrainerClientAssignment from "../entites/TrainerClientAssignment.js";

export default interface TrainerClientAssignmentRepository{
  create(assignment:TrainerClientAssignment):Promise<TrainerClientAssignment>
  update(assignment:TrainerClientAssignment):Promise<TrainerClientAssignment>
  
  findById(assignment_id:string):Promise<TrainerClientAssignment | null>
  findByGymId(gym_id:string):Promise<TrainerClientAssignment[]>
  findByTrainerId(gym_id: string,trainer_id:string):Promise<TrainerClientAssignment[] | null>
  findByClientId(gym_id: string,client_id:string):Promise<TrainerClientAssignment[]| null>
  findActiveByClientId(gym_id: string,client_id:string):Promise<TrainerClientAssignment| null>
  findByGymAndAssignmentId(gym_id: string,assignment_id: string): Promise<TrainerClientAssignment | null>;
}