
import Client from "../domain/entities/Client.js";
import type ClientRepository from "../domain/repositories/ClientRepository.js";
import ClientModel from "../../../infrastructure/database/models/ClientModel.js";

export default class MongoClientRepository implements ClientRepository {

  private toDomain(doc: any): Client {
    return new Client({
      id: doc.id,
      gym_id: doc.gym_id,
      account_id: doc.account_id ?? null,

      first_name: doc.first_name,
      last_name: doc.last_name,

      email: doc.email ?? null,
      phone: doc.phone,

      date_of_birth: doc.date_of_birth ?? null,
      gender: doc.gender ?? null,

      emergency_contact: doc.emergency_contact
        ? {
            name: doc.emergency_contact.name,
            relationship: doc.emergency_contact.relationship,
            phone: doc.emergency_contact.phone,
          }
        : null,

      status: doc.status,

      joined_at: doc.joined_at,
      created_at: doc.created_at,
      updated_at: doc.updated_at ?? null,
      deleted_at: doc.deleted_at ?? null,
    });
  }

  async create(client: Client): Promise<Client> {
    const createdClient = await ClientModel.create({
      id: client.id,
      gym_id: client.gym_id,
      account_id: client.account_id,

      first_name: client.first_name,
      last_name: client.last_name,

      email: client.email,
      phone: client.phone,

      date_of_birth: client.date_of_birth,
      gender: client.gender,

      emergency_contact: client.emergency_contact,

      status: client.status,

      joined_at: client.joined_at,
      created_at: client.created_at,
      updated_at: client.updated_at,
      deleted_at: client.deleted_at,
    });

    return this.toDomain(createdClient);
  }

  async findById(id: string): Promise<Client | null> {
    const doc = await ClientModel.findOne({
      id,
      deleted_at: null,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findByAccountId(account_id: string): Promise<Client[]> {
    const docs = await ClientModel.find({
      account_id,
      deleted_at: null,
    });

    return docs.map(doc => this.toDomain(doc));
  }

  async findByGymId(gym_id: string): Promise<Client[]> {
    const docs = await ClientModel.find({
      gym_id,
      deleted_at: null,
    });

    return docs.map(doc => this.toDomain(doc));
  }

  async findByGymAndClientId(
    gym_id: string,
    client_id: string
  ): Promise<Client | null> {
    const doc = await ClientModel.findOne({
      gym_id,
      id: client_id,
      deleted_at: null,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async findByGymAndEmail(
    gym_id: string,
    email: string
  ): Promise<Client | null> {
    const doc = await ClientModel.findOne({
      gym_id,
      email: email.trim().toLowerCase(),
      deleted_at: null,
    });

    if (!doc) return null;

    return this.toDomain(doc);
  }

  async update(client: Client): Promise<Client> {
    const updatedClient = await ClientModel.findOneAndUpdate(
      {
        id: client.id,
        deleted_at: null,
      },
      {
        account_id: client.account_id,

        first_name: client.first_name,
        last_name: client.last_name,

        email: client.email,
        phone: client.phone,

        date_of_birth: client.date_of_birth,
        gender: client.gender,

        emergency_contact: client.emergency_contact,

        status: client.status,

        joined_at: client.joined_at,
        updated_at: client.updated_at,
        deleted_at: client.deleted_at,
      },
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!updatedClient) {
      throw new Error("Client not found or already deleted.");
    }

    return this.toDomain(updatedClient);
  }

  async delete(id: string): Promise<void> {
    const now = new Date();

    const deletedClient = await ClientModel.findOneAndUpdate(
      {
        id,
        deleted_at: null,
      },
      {
        deleted_at: now,
        updated_at: now,
      },
      {
        returnDocument: "after",
      }
    );

    if (!deletedClient) { 
      throw new Error("Client not found or already deleted.");
    }
  }

  async countByGymId(gym_id: string): Promise<number> {
    return ClientModel.countDocuments({
      gym_id,
      status: "ACTIVE",
      deleted_at: null,
    });
  }
}
