import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    subject: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    sender: {
      type: String,
      required: true,
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
    },
  },
  { authoIndex: true, cleanIndexes: true, timestamps: true },
);
export const Contact = mongoose.model("contact_messeges", contactSchema);
