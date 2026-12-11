
import mongoose, { Schema } from "mongoose";

const TrainerClientAssignmentSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
    },

    gym_id: {
      type: String,
      required: true,
      index: true,
    },

    trainer_id: {
      type: String,
      required: true,
    },

    client_id: {
      type: String,
      required: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "ENDED"],
      default: "ACTIVE",
      required: true,
    },

    assigned_at: {
      type: Date,
      required: true,
    },

    ended_at: {
      type: Date,
      default: null,
    },

    created_at: {
      type: Date,
      required: true,
    },

    updated_at: {
      type: Date,
      required: true,
    },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

TrainerClientAssignmentSchema.index({gym_id: 1,trainer_id: 1,status: 1,});

TrainerClientAssignmentSchema.index({gym_id: 1,client_id: 1,status: 1,});

const TrainerClientAssignmentModel = mongoose.model( "TrainerClientAssignment",TrainerClientAssignmentSchema );

export default TrainerClientAssignmentModel;
