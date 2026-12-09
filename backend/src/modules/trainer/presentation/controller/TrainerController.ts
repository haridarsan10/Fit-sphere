import type AddTrainer from "../../application/use-cases/AddTrainer.js";
import type ChangeTrainerStatus from "../../application/use-cases/ChangeTrainerStatus.js";
import type DeleteTrainer from "../../application/use-cases/DeleteTrainer.js";
import type GetTrainerById from "../../application/use-cases/GetTrainerById.js";
import type GetTrainers from "../../application/use-cases/GetTrainers.js";
import type UpdateTrainer from "../../application/use-cases/UpdateTrainer.js";

export default class TrainerController{
  constructor(
     private addTrainerUseCase:AddTrainer,
     private getTrainersUseCase:GetTrainers,
     private getTrainerByIdUseCase:GetTrainerById,
     private updateTrainerUseCase:UpdateTrainer,
     private deleteTrainerUseCase:DeleteTrainer,
     private changeTrainerStatusUseCase:ChangeTrainerStatus
  ){}

  async addTrainer(req: any, res: any) {
    try {
      const {first_name,last_name,email,phone,specializations,experience_years,bio} = req.body;

      const {gym_id} = req.params
      const owner_id = req.user.sub;

      const result = await this.addTrainerUseCase.execute({
        gym_id,
        owner_id,
        first_name,
        last_name,
        email,
        phone,
        specializations,
        experience_years,
        bio
      });

      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  } 

  async getTrainers(req: any, res: any) {
    try {
      const { gym_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.getTrainersUseCase.execute({
        gym_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getTrainerById(req: any, res: any) {
    try {
      const { gym_id, trainer_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.getTrainerByIdUseCase.execute({
        gym_id,
        trainer_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async updateTrainer(req: any, res: any) {
    try {
      const { gym_id, trainer_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.updateTrainerUseCase.execute({
        ...req.body,
        gym_id,
        trainer_id,
        owner_id,
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

    async deleteTrainer(req: any, res: any) {
    try {
      const { gym_id, trainer_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.deleteTrainerUseCase.execute({
        gym_id,
        trainer_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async changeTrainerStatus(req: any, res: any) {
    try {
      const { gym_id, trainer_id } = req.params;
      const { status } = req.body;
      const owner_id = req.user.sub;

      const result = await this.changeTrainerStatusUseCase.execute({
        gym_id,
        trainer_id,
        owner_id,
        status
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

}