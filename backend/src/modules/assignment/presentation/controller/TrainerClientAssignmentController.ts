import type CreateTrainerClientAssignment from "../../application/use-cases/CreateTrainerClientAssignment.js";
import type EndAssignment from "../../application/use-cases/EndAssignment.js";
import type GetClientAssignmentHistory from "../../application/use-cases/GetClientAssignmentHistory.js";
import type GetTrainerAssignments from "../../application/use-cases/GetTrainerAssignments.js";
import type GetAssignments from "../../application/use-cases/GetAssignments.js";
import type ReassignTrainerClient from "../../application/use-cases/ReassignTrainerClient.js";

export default class TrainerClientAssignmentController{
  constructor(
    private createAssignmentUseCase:CreateTrainerClientAssignment,
    private endAssignmentUseCase:EndAssignment,
    private getAssignmentsUseCase:GetAssignments,
    private trainerAssignmentsUseCase:GetTrainerAssignments,
    private clientAssignmentHistoryUseCase:GetClientAssignmentHistory,
    private reassignAssignmentUseCase:ReassignTrainerClient
  ){}


  async createAssignment(req: any, res: any) {
    try {
      const {client_id,trainer_id} = req.body;

      const {gym_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.createAssignmentUseCase.execute({
        gym_id,
        client_id,
        owner_id,
        trainer_id
      })

      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  } 

  async endAssignment(req: any, res: any) {
    try {

      const {gym_id,assignment_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.endAssignmentUseCase.execute({
        assignment_id,
        owner_id,
        gym_id
      })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  } 

   async getAssignments(req: any, res: any) {
    try {

      const {gym_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.getAssignmentsUseCase.execute({
        gym_id,
        owner_id
      })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }   

   async trainerAssignments(req: any, res: any) {
    try {

      const {gym_id,trainer_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.trainerAssignmentsUseCase.execute({
        gym_id,
        owner_id,
        trainer_id
      })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }     

  async clientAssignmentHistory(req: any, res: any) {
    try {

      const {gym_id,client_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.clientAssignmentHistoryUseCase.execute({
        gym_id,
        owner_id,
        client_id
      })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }  
  
  async reassignAssignment(req: any, res: any) {
    try {

      const {gym_id,client_id} = req.params

      const {new_trainer_id}=req.body

      const owner_id = req.user.sub;

      const result = await this.reassignAssignmentUseCase.execute({
        gym_id,
        owner_id,
        client_id,
        new_trainer_id
      })

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }  
  
  
}