import type {
  Client,
  ClientEmergencyContact,
  ClientStatus,
} from "./ClientTypes";

export interface AddClientInput {
  gym_id: string;
  first_name: string;
  last_name: string;
  email?: string | null;
  phone: string;
  date_of_birth?: string | null;
  gender?: string | null;
  emergency_contact?: ClientEmergencyContact | null;
}

export interface UpdateClientInput {
  first_name?: string;
  last_name?: string;
  email?: string | null;
  phone?: string;
  date_of_birth?: string | null;
  gender?: string | null;
  emergency_contact?: ClientEmergencyContact | null;
}

export interface ChangeClientStatusInput {
  status: ClientStatus;
}

export interface GetClientsResponse {
  gym_id: string;
  total: number;
  clients: Client[];
}
