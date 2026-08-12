import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    name: {
      type: String,
      required: true
    },

    email: {
      type: String,
      required: true
    },

    phone: {
      type: String,
      required: true
    },

    company: {
      type: String,
      required: true
    },

    status: {
      type: String,
      enum: ["Lead", "Prospect", "Customer"],
      default: "Lead"
    },

    notes: {
      type: String
    }
  },
  {
    timestamps: true
  }
);

export default mongoose.model("Contact", contactSchema);    
