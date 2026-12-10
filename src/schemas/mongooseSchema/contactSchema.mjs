import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    message: {
      type: String,
    },
  },
  { authoIndex: true, cleanIndexes: true, timestamps: true },
);
export const Contact = mongoose.model("contact_messeges", contactSchema);
