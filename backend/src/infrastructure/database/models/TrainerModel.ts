
import mongoose, { Schema } from "mongoose";

const TrainerSchema = new Schema(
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

    account_id: {
      type: String,
      default: null,
    },

    first_name: {
      type: String,
      required: true,
      trim: true,
    },

    last_name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      default: null,
      trim: true,
      lowercase: true,
    },

    phone: {
      type: String,
      required: true,
      trim: true,
    },

    specializations: {
      type: [String],
      required: true,
      validate: {
        validator: (value: string[]) =>
          value.length > 0 && value.every((item) => item.trim().length > 0),
        message: "At least one valid specialization is required",
      },
    },

    experience_years: {
      type: Number,
      required: true,
      min: 0,
    },

    bio: {
      type: String,
      default: null,
      trim: true,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "SUSPENDED"],
      default: "ACTIVE",
      required: true,
    },

    joined_at: {
      type: Date,
      required: true,
    },

    created_at: {
      type: Date,
      required: true,
    },

    updated_at: {
      type: Date,
      default:null,
    },

    deleted_at: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: false,
    versionKey: false,
  }
);

// Indexes

TrainerSchema.index({ gym_id: 1, status: 1 });
TrainerSchema.index({ account_id: 1 });
TrainerSchema.index({ gym_id: 1, email: 1 });


const TrainerModel = mongoose.model("Trainer", TrainerSchema);

export default TrainerModel;
