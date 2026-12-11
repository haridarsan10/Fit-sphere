
export type AssignmentStatus = "ACTIVE" | "ENDED";

export type TrainerClientAssignmentProps = {
  id: string;
  gym_id: string;
  trainer_id: string;
  client_id: string;
  status?: AssignmentStatus;
  assigned_at?: Date;
  ended_at?: Date | null;
  created_at?: Date;
  updated_at?: Date;
};

export default class TrainerClientAssignment {
  public id: string;
  public gym_id: string;
  public trainer_id: string;
  public client_id: string;
  public status: AssignmentStatus;
  public assigned_at: Date;
  public ended_at: Date | null;
  public created_at: Date;
  public updated_at: Date;

  constructor(props: TrainerClientAssignmentProps) {
    if (!props.id?.trim()) {
      throw new Error("Assignment ID is required.");
    }

    if (!props.gym_id?.trim()) {
      throw new Error("Gym ID is required.");
    }

    if (!props.trainer_id?.trim()) {
      throw new Error("Trainer ID is required.");
    }

    if (!props.client_id?.trim()) {
      throw new Error("Client ID is required.");
    }

    if (props.trainer_id === props.client_id) {
      throw new Error("Trainer and client cannot be the same.");
    }

    const now = new Date();

    this.id = props.id;
    this.gym_id = props.gym_id;
    this.trainer_id = props.trainer_id;
    this.client_id = props.client_id;
    this.status = props.status ?? "ACTIVE";
    this.assigned_at = props.assigned_at ?? now;
    this.ended_at = props.ended_at ?? null;
    this.created_at = props.created_at ?? now;
    this.updated_at = props.updated_at ?? now;

    if (this.status === "ACTIVE" && this.ended_at !== null) {
      throw new Error("An active assignment cannot have an end date.");
    }

    if (this.status === "ENDED" && this.ended_at === null) {
      throw new Error("An ended assignment must have an end date.");
    }
  }

  isActive(): boolean {
    return this.status === "ACTIVE";
  }

  isEnded(): boolean {
    return this.status === "ENDED";
  }


  end(): void {
    if (this.isEnded()) {
      throw new Error("This assignment has already ended.");
    }

    this.status = "ENDED";
    this.ended_at = new Date();
    this.updated();
  }


  updated(): void {
    this.updated_at = new Date();
  }
}
