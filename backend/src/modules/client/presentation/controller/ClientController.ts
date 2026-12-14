
import type AddClient from "../../application/use-cases/AddClient.js";
import type ChangeClientStatus from "../../application/use-cases/ChangeClientStatus.js";
import type DeleteClient from "../../application/use-cases/DeleteClient.js";
import type GetClientById from "../../application/use-cases/GetClientById.js";
import type GetClients from "../../application/use-cases/GetClients.js";
import type UpdateClient from "../../application/use-cases/UpdateClient.js";

export default class ClientController {
  constructor(
    private addClientUseCase: AddClient,
    private getClientsUseCase: GetClients,
    private getClientByIdUseCase: GetClientById,
    private updateClientUseCase: UpdateClient,
    private deleteClientUseCase: DeleteClient,
    private changeStatusUseCase: ChangeClientStatus
  ) {}

  async addClient(req: any, res: any) {
    try {
      const {gym_id,first_name,last_name,email,phone,date_of_birth,gender,emergency_contact} = req.body;

      const dateOfBirth=new Date(date_of_birth)

      const owner_id = req.user.sub;

      const result = await this.addClientUseCase.execute({
        gym_id,
        owner_id,
        first_name,
        last_name,
        email,
        phone,
        date_of_birth:dateOfBirth,
        gender,
        emergency_contact
      });

      return res.status(201).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getClients(req: any, res: any) {
    try {
      const { gym_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.getClientsUseCase.execute({
        gym_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async getClientById(req: any, res: any) {
    try {
      const { gym_id, client_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.getClientByIdUseCase.execute({
        gym_id,
        client_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async updateClient(req: any, res: any) {
    try {
      const { gym_id, client_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.updateClientUseCase.execute({
        ...req.body,
        date_of_birth:new Date(req.body.date_of_birth),
        gym_id,
        client_id,
        owner_id,
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async deleteClient(req: any, res: any) {
    try {
      const { gym_id, client_id } = req.params;
      const owner_id = req.user.sub;

      const result = await this.deleteClientUseCase.execute({
        gym_id,
        client_id,
        owner_id
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }

  async changeClientStatus(req: any, res: any) {
    try {
      const { gym_id, client_id } = req.params;
      const { status } = req.body;
      const owner_id = req.user.sub;

      const result = await this.changeStatusUseCase.execute({
        gym_id,
        client_id,
        owner_id,
        status
      });

      return res.status(200).json(result);
    } catch (error: any) {
      return res.status(400).json({ message: error.message });
    }
  }
}
