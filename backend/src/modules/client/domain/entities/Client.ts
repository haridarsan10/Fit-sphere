
export type ClientStatus =
  | "ACTIVE"
  | "INACTIVE"
  | "SUSPENDED";

  export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

// Client entity properties
export interface ClientProps {
  id: string;

  gym_id: string;
  account_id?: string | null;

  first_name: string;
  last_name: string;

  email?: string | null;
  phone: string;

  date_of_birth?: Date | null;
  gender?: string | null;

  emergency_contact?: EmergencyContact | null;

  status?: ClientStatus;

  joined_at?: Date;
  created_at?: Date;
  updated_at?: Date | null;
  deleted_at?: Date | null;
}

export default class Client {
  public readonly id: string;

  public readonly gym_id: string;
  public account_id: string | null;

  public first_name: string;
  public last_name: string;

  public email: string | null;
  public phone: string;

  public date_of_birth: Date | null;
  public gender: string | null;

  public emergency_contact: EmergencyContact | null;

  public status: ClientStatus;

  public joined_at: Date;
  public created_at: Date;
  public updated_at: Date | null;
  public deleted_at: Date | null;

  constructor(params: ClientProps) {
    this.id = params.id;

    this.gym_id = params.gym_id;
    this.account_id = params.account_id ?? null;

    this.first_name = params.first_name;
    this.last_name = params.last_name;

    this.email = params.email ?? null;
    this.phone = params.phone;

    this.date_of_birth = params.date_of_birth ?? null;
    this.gender = params.gender ?? null;

    this.emergency_contact = params.emergency_contact ?? null;

    this.status = params.status ?? "ACTIVE";

    this.joined_at = params.joined_at ?? new Date();
    this.created_at = params.created_at ?? new Date();
    this.updated_at = params.updated_at ?? null;
    this.deleted_at = params.deleted_at ?? null;

    this.validate();
  }

  // =========================
  // VALIDATION
  // =========================

  private validate(): void {
    if (!this.id?.trim()) {
      throw new Error("Client ID is required.");
    }

    if (!this.gym_id?.trim()) {
      throw new Error("Gym ID is required.");
    }

    if (!this.first_name?.trim()) {
      throw new Error("Client first name is required.");
    }

    if (!this.last_name?.trim()) {
      throw new Error("Client last name is required.");
    }

    if (!this.phone?.trim()) {
      throw new Error("Client phone number is required.");
    }

    if (this.account_id !== null && !this.account_id.trim()) {
      throw new Error("Invalid account ID.");
    }

    this.validateEmail(this.email);
    this.validateDateOfBirth(this.date_of_birth);
    this.validateEmergencyContact(this.emergency_contact);
  }

  private validateEmail(email: string | null): void {
    if (email === null) {
      return;
    }

    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email_pattern.test(email.trim())) {
      throw new Error("Invalid client email address.");
    }
  }

  private validateDateOfBirth(date: Date | null): void {
    if (date === null) {
      return;
    }

    if (
      !(date instanceof Date) ||
      Number.isNaN(date.getTime()) ||
      date > new Date()
    ) {
      throw new Error("Invalid client date of birth.");
    }
  }

  private validateEmergencyContact(
    contact: EmergencyContact | null
  ): void {
    if (contact === null) {
      return;
    }

    if (
      !contact.name?.trim() ||
      !contact.relationship?.trim() ||
      !contact.phone?.trim()
    ) {
      throw new Error("Complete emergency contact information is required.");
    }
  }

  // =========================
  // DELETED CLIENT PROTECTION
  // =========================

  private ensureNotDeleted(): void {
    if (this.isDeleted()) {
      throw new Error("Cannot perform operations on a deleted client.");
    }
  }

  // =========================
  // STATUS CHECKS
  // =========================

  public isActive(): boolean {
    return this.status === "ACTIVE";
  }

  public isInactive(): boolean {
    return this.status === "INACTIVE";
  }

  public isSuspended(): boolean {
    return this.status === "SUSPENDED";
  }

  // =========================
  // STATUS TRANSITIONS
  // =========================

  public activate(): void {
    this.ensureNotDeleted();

    if (this.isSuspended()) {
      throw new Error("Suspended clients cannot be activated directly.");
    }

    this.status = "ACTIVE";
    this.updated_at = new Date();
  }

  public deactivate(): void {
    this.ensureNotDeleted();

    if (!this.isActive()) {
      throw new Error("Only active clients can be deactivated.");
    }

    this.status = "INACTIVE";
    this.updated_at = new Date();
  }

  public suspend(): void {
    this.ensureNotDeleted();

    if (!this.isActive()) {
      throw new Error("Only active clients can be suspended.");
    }

    this.status = "SUSPENDED";
    this.updated_at = new Date();
  }

  // =========================
  // PERSONAL INFORMATION
  // =========================

  public updatePersonalInformation(
    first_name: string,
    last_name: string,
    email: string | null,
    phone: string,
    date_of_birth: Date | null,
    gender: string | null
  ): void {
    this.ensureNotDeleted();

    if (!first_name?.trim()) {
      throw new Error("Client first name is required.");
    }

    if (!last_name?.trim()) {
      throw new Error("Client last name is required.");
    }

    if (!phone?.trim()) {
      throw new Error("Client phone number is required.");
    }

    this.validateEmail(email);
    this.validateDateOfBirth(date_of_birth);

    this.first_name = first_name.trim();
    this.last_name = last_name.trim();
    this.email = email?.trim() || null;
    this.phone = phone.trim();
    this.date_of_birth = date_of_birth;
    this.gender = gender?.trim() || null;

    this.updated_at = new Date();
  }

  // =========================
  // EMERGENCY CONTACT
  // =========================

  public updateEmergencyContact(
    contact: EmergencyContact | null
  ): void {
    this.ensureNotDeleted();

    this.validateEmergencyContact(contact);

    this.emergency_contact = contact;
    this.updated_at = new Date();
  }

  // =========================
  // ACCOUNT LINKING
  // =========================

  public linkAccount(account_id: string): void {
    this.ensureNotDeleted();

    if (!account_id?.trim()) {
      throw new Error("Account ID is required.");
    }

    if (this.account_id) {
      throw new Error("Client is already linked to an account.");
    }

    this.account_id = account_id.trim();
    this.updated_at = new Date();
  }

  public unlinkAccount(): void {
    this.ensureNotDeleted();

    if (!this.account_id) {
      throw new Error("Client is not linked to an account.");
    }

    this.account_id = null;
    this.updated_at = new Date();
  }

  public isLinkedToAccount(): boolean {
    return this.account_id !== null;
  }

  // =========================
  // SOFT DELETION
  // =========================

  public isDeleted(): boolean {
    return this.deleted_at !== null;
  }

  public delete(): void {
    if (this.isDeleted()) {
      throw new Error("Client is already deleted.");
    }

    this.deleted_at = new Date();
    this.updated_at = new Date();
  }
}
