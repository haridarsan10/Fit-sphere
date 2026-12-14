
import Trainer from "../domain/entities/Trainer.js";
import type TrainerRepository from "../domain/repositories/TrainerRepository.js";
import TrainerModel from "../../../infrastructure/database/models/TrainerModel.js";

export default class MongoTrainerRepository implements TrainerRepository {

  private toDomain(doc: any): Trainer {
    return new Trainer({
      id: doc.id,
      gym_id: doc.gym_id,
      account_id: doc.account_id ?? null,

      first_name: doc.first_name,
      last_name: doc.last_name,
      email: doc.email ?? null,
      phone: doc.phone,

      specializations: doc.specializations,
      experience_years: doc.experience_years,
      bio: doc.bio ?? null,

      status: doc.status,

      joined_at: doc.joined_at,
      created_at: doc.created_at,
      updated_at: doc.updated_at,
      deleted_at: doc.deleted_at ?? null,
    });
  }

  async create(trainer: Trainer): Promise<Trainer> {
    const doc = await TrainerModel.create({
      id: trainer.id,
      gym_id: trainer.gym_id,
      account_id: trainer.account_id,

      first_name: trainer.first_name,
      last_name: trainer.last_name,
      email: trainer.email,
      phone: trainer.phone,

      specializations: trainer.specializations,
      experience_years: trainer.experience_years,
      bio: trainer.bio,

      status: trainer.status,

      joined_at: trainer.joined_at,
      created_at: trainer.created_at,
      updated_at: trainer.updated_at,
      deleted_at: trainer.deleted_at,
    });

    return this.toDomain(doc);
  }

  async findById(id: string): Promise<Trainer | null> {
    const doc = await TrainerModel.findOne({
      id,
      deleted_at: null,
    });

    return doc ? this.toDomain(doc) : null;
  }

  async findByAccountId(account_id: string): Promise<Trainer[]> {
    const docs = await TrainerModel.find({
      account_id,
      deleted_at: null,
    });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByGymId(gym_id: string): Promise<Trainer[]> {
    const docs = await TrainerModel.find({
      gym_id,
      deleted_at: null,
    });

    return docs.map((doc) => this.toDomain(doc));
  }

  async findByGymAndTrainerId(
    gym_id: string,
    trainer_id: string
  ): Promise<Trainer | null> {
    const doc = await TrainerModel.findOne({
      gym_id,
      id: trainer_id,
      deleted_at: null,
    });

    return doc ? this.toDomain(doc) : null;
  }

  async findByGymAndEmail(
    gym_id: string,
    email: string
  ): Promise<Trainer | null> {
    const doc = await TrainerModel.findOne({
      gym_id,
      email: email.toLowerCase().trim(),
      deleted_at: null,
    });

    return doc ? this.toDomain(doc) : null;
  }

  async update(trainer: Trainer): Promise<Trainer> {
    const doc = await TrainerModel.findOneAndUpdate(
      {
        id: trainer.id,
        gym_id: trainer.gym_id,
        deleted_at: null,
      },
      {
        $set: {
          account_id: trainer.account_id,

          first_name: trainer.first_name,
          last_name: trainer.last_name,
          email: trainer.email,
          phone: trainer.phone,

          specializations: trainer.specializations,
          experience_years: trainer.experience_years,
          bio: trainer.bio,

          status: trainer.status,
          updated_at: trainer.updated_at,
          deleted_at: trainer.deleted_at,
        },
      },
      { returnDocument: "after", runValidators: true }
    );

    if (!doc) {
      throw new Error("Trainer not found or already deleted");
    }

    return this.toDomain(doc);
  }

  async delete(id: string): Promise<void> {
    const result = await TrainerModel.findOneAndUpdate(
      {
        id,
        deleted_at: null,
      },
      {
        $set: {
          deleted_at: new Date(),
          updated_at: new Date(),
        },
      }
    );

    if (!result) {
      throw new Error("Trainer not found or already deleted");
    }
  }

  async countByGymId(gym_id: string): Promise<number> {
    return TrainerModel.countDocuments({
      gym_id,
      status: "ACTIVE",
      deleted_at: null,
    });
  }
}
