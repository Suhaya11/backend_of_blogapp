import mongoose from "mongoose";

const addProjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    details: {
      type: String,
      required: true,
    },
    link: { type: String, required: true, unique: true },
    repo: { type: String, required: true, unique: true },
    features: [
      {
        type: String,
      },
    ],
    stack: [{ type: String }],
  },
  {
    autoIndex: true,
    cleanIndexes: true,
    timestamps: true,
  },
);
export const addProject = mongoose.model("projects", addProjectSchema);
