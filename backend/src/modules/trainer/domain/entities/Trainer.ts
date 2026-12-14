
export type TrainerStatus = "ACTIVE" | "INACTIVE" | "SUSPENDED";

export interface TrainerProps {
  id: string;
  gym_id: string;
  account_id?: string | null;

  first_name: string;
  last_name: string;
  email?: string | null;
  phone: string;

  specializations: string[];
  experience_years: number;
  bio?: string | null;

  status?: TrainerStatus;

  joined_at?: Date;
  created_at?: Date;
  updated_at?: Date | null;
  deleted_at?: Date | null;
}

export default class Trainer {
  public readonly id: string;
  public readonly gym_id: string;

  public account_id: string | null;

  public first_name: string;
  public last_name: string;
  public email: string | null;
  public phone: string;

  public specializations: string[];
  public experience_years: number;
  public bio: string | null;

  public status: TrainerStatus;

  public joined_at: Date;
  public created_at: Date;
  public updated_at: Date | null;
  public deleted_at: Date | null;

  constructor(props: TrainerProps) {
    if (!props.id.trim()) {
      throw new Error("Trainer ID is required");
    }

    if (!props.gym_id.trim()) {
      throw new Error("Gym ID is required");
    }

    if (!props.first_name.trim()) {
      throw new Error("First name is required");
    }

    if (!props.last_name.trim()) {
      throw new Error("Last name is required");
    }

    if (!props.phone.trim()) {
      throw new Error("Phone number is required");
    }

    if (
      props.email !== undefined &&
      props.email !== null &&
      !props.email.trim()
    ) {
      throw new Error("Email cannot be empty");
    }

    if (
      !Array.isArray(props.specializations) ||
      props.specializations.length === 0 ||
      props.specializations.some((item) => !item.trim())
    ) {
      throw new Error("At least one valid specialization is required");
    }

    if (
      !Number.isFinite(props.experience_years) ||
      props.experience_years < 0
    ) {
      throw new Error("Experience years must be a non-negative number");
    }

    this.id = props.id;
    this.gym_id = props.gym_id;

    this.account_id = props.account_id ?? null;

    this.first_name = props.first_name.trim();
    this.last_name = props.last_name.trim();
    this.email = props.email?.trim() || null;
    this.phone = props.phone.trim();

    this.specializations = [...new Set(
      props.specializations.map((item) => item.trim())
    )];

    this.experience_years = props.experience_years;
    this.bio = props.bio?.trim() || null;

    this.status = props.status ?? "ACTIVE";

    this.joined_at = props.joined_at ?? new Date();
    this.created_at = props.created_at ?? new Date();
    this.updated_at = props.updated_at ?? null;
    this.deleted_at = props.deleted_at ?? null;
  }

  
  // Status helpers

  isActive(): boolean {
    return this.status === "ACTIVE";
  }

  isInactive(): boolean {
    return this.status === "INACTIVE";
  }

  isSuspended(): boolean {
    return this.status === "SUSPENDED";
  }

  activate(): void {
    this.ensureNotDeleted();

    if (this.isSuspended()) {
      throw new Error("Suspended trainer cannot be activated directly");
    }

    this.status = "ACTIVE";
    this.updated();
  }

  deactivate(): void {
    this.ensureNotDeleted();

    this.status = "INACTIVE";
    this.updated();
  }

  suspend(): void {
    this.ensureNotDeleted();

    this.status = "SUSPENDED";
    this.updated();
  }

  // Profile update

  updatePersonalInformation(data: {
    first_name?: string;
    last_name?: string;
    email?: string | null;
    phone?: string;
    specializations?: string[];
    experience_years?: number;
    bio?: string | null;
  }): void {
    this.ensureNotDeleted();

    if (data.first_name !== undefined) {
      if (!data.first_name.trim()) {
        throw new Error("First name cannot be empty");
      }
      this.first_name = data.first_name.trim();
    }

    if (data.last_name !== undefined) {
      if (!data.last_name.trim()) {
        throw new Error("Last name cannot be empty");
      }
      this.last_name = data.last_name.trim();
    }

    if (data.email !== undefined) {
      this.email = data.email?.trim() || null;
    }

    if (data.phone !== undefined) {
      if (!data.phone.trim()) {
        throw new Error("Phone number cannot be empty");
      }
      this.phone = data.phone.trim();
    }

    if (data.specializations !== undefined) {
      if (
        data.specializations.length === 0 ||
        data.specializations.some((item) => !item.trim())
      ) {
        throw new Error("At least one valid specialization is required");
      }

      this.specializations = [...new Set(
        data.specializations.map((item) => item.trim())
      )];
    }

    if (data.experience_years !== undefined) {
      if (
        !Number.isFinite(data.experience_years) ||
        data.experience_years < 0
      ) {
        throw new Error("Experience years must be a non-negative number");
      }

      this.experience_years = data.experience_years;
    }

    if (data.bio !== undefined) {
      this.bio = data.bio?.trim() || null;
    }

    this.updated();
  }

  // Account linking

  linkAccount(account_id: string): void {
    this.ensureNotDeleted();

    if (!account_id.trim()) {
      throw new Error("Account ID is required");
    }

    this.account_id = account_id;
    this.updated();
  }

  unlinkAccount(): void {
    this.ensureNotDeleted();

    this.account_id = null;
    this.updated();
  }

  isLinkedToAccount(): boolean {
    return this.account_id !== null;
  }

  // Soft deletion

  isDeleted(): boolean {
    return this.deleted_at !== null;
  }

  delete(): void {
    this.ensureNotDeleted();

    const now = new Date();

    this.deleted_at = now;
    this.updated_at = now;
  }

  private ensureNotDeleted(): void {
    if (this.isDeleted()) {
      throw new Error("Cannot modify a deleted trainer");
    }
  }

  private updated(): void {
    this.updated_at = new Date();
  }
}
