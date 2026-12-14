import TrainerClientAssignment from "../domain/entites/TrainerClientAssignment.js";
import type TrainerClientAssignmentRepository from "../domain/repositories/TrainerClientAssignmentRepository.js";
import TrainerClientAssignmentModel from "../../../infrastructure/database/models/TrainerClientAssignmentModel.js";

export default class MongoTrainerClientAssignmentRepository implements TrainerClientAssignmentRepository{

  private toDomain(doc:any):TrainerClientAssignment{
    return new TrainerClientAssignment({
      id: doc.id,
      gym_id: doc.gym_id,
      trainer_id: doc.trainer_id,
      client_id: doc.client_id,
      status: doc.status,
      assigned_at: doc.assigned_at,
      ended_at: doc.ended_at ?? null,
      created_at: doc.created_at,
      updated_at: doc.updated_at,
    })
  }

  async create(assignment: TrainerClientAssignment): Promise<TrainerClientAssignment> {
    const doc = await TrainerClientAssignmentModel.create({
      id: assignment.id,
      gym_id: assignment.gym_id,
      trainer_id: assignment.trainer_id,
      client_id: assignment.client_id,
      status: assignment.status,
      assigned_at: assignment.assigned_at,
      ended_at: assignment.ended_at,
      created_at: assignment.created_at,
      updated_at: assignment.updated_at,
    });

    return this.toDomain(doc); 
  }

  async findActiveByClientId(gym_id: string, client_id: string): Promise<TrainerClientAssignment | null> {
    const doc = await TrainerClientAssignmentModel.findOne({gym_id,client_id,status: "ACTIVE",});

    return doc ? this.toDomain(doc) : null;
  }

  async findByClientId(gym_id: string, client_id: string): Promise<TrainerClientAssignment[] | null> {
     const docs = await TrainerClientAssignmentModel.find({ gym_id, client_id }).sort({ assigned_at: -1 });

    return docs.map((doc) => this.toDomain(doc));
  }  

  async findByGymId(gym_id: string): Promise<TrainerClientAssignment[]> {
    const docs = await TrainerClientAssignmentModel.find({ gym_id }).sort({ assigned_at: -1 });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findById(assignment_id: string): Promise<TrainerClientAssignment | null> {
    const doc = await TrainerClientAssignmentModel.findOne({ assignment_id });
    return doc ? this.toDomain(doc) : null;
  }

  async findByTrainerId(gym_id: string, trainer_id: string): Promise<TrainerClientAssignment[] | null> {
    const docs = await TrainerClientAssignmentModel.find({ gym_id, trainer_id }).sort({ assigned_at: -1 });

    return docs.map((doc) => this.toDomain(doc));
  }

  async update(assignment: TrainerClientAssignment): Promise<TrainerClientAssignment> {
    const doc = await TrainerClientAssignmentModel.findOneAndUpdate(
      {
        id: assignment.id,
        gym_id: assignment.gym_id,
      },
      {
        $set: {
          status: assignment.status,
          ended_at: assignment.ended_at,
          updated_at: assignment.updated_at,
        },
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!doc) {
      throw new Error("Assignment not found.");
    }

    return this.toDomain(doc);
  }

  async findByGymAndAssignmentId(gym_id: string, assignment_id: string): Promise<TrainerClientAssignment | null> {
    const doc = await TrainerClientAssignmentModel.findOne({
      gym_id,
      id: assignment_id,
    });

    return doc ? this.toDomain(doc) : null;
  }
}