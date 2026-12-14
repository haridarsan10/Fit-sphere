
export type ClientStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "SUSPENDED";

export interface ClientEmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

export interface Client {
  id: string;
  gym_id: string;
  account_id: string | null;

  first_name: string;
  last_name: string;
  email: string | null;
  phone: string;

  date_of_birth: string | null;
  gender: string | null;

  emergency_contact: ClientEmergencyContact | null;

  status: ClientStatus;

  joined_at: string;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
}
