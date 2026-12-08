
import mongoose, { Schema } from "mongoose";

const EmergencyContactSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    relationship: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { _id: false }
);

const ClientSchema = new Schema(
  {
    id: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },

    gym_id: {
      type: String,
      required: true,
      index: true,
    },

    account_id: {
      type: String,
      default: null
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

    date_of_birth: {
      type: Date,
      default: null,
    },

    gender: {
      type: String,
      default: null,
    },

    emergency_contact: {
      type: EmergencyContactSchema,
      default: null,
    },

    status: {
      type: String,
      enum: ["ACTIVE", "INACTIVE", "SUSPENDED"],
      default: "ACTIVE",
      required: true,
    },

    joined_at: {
      type: Date,
      default: Date.now,
      required: true,
    },

    created_at: {
      type: Date,
      default: Date.now,
      required: true,
    },

    updated_at: {
      type: Date,
      default: null,
    },

    deleted_at: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: false,
  }
);


ClientSchema.index({ gym_id: 1, status: 1 });

ClientSchema.index({ account_id: 1 });

const ClientModel = mongoose.model("Client", ClientSchema);

export default ClientModel;
