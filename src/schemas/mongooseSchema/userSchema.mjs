import mongoose from "mongoose";

export const userSchema = new mongoose.Schema(
  {
    username: {
      type: mongoose.Schema.Types.String,
      required: true,
      unique: true,
    },
    password: {
      type: mongoose.Schema.Types.String,
      required: true,
      select: false,
    },
    email: {
      type: mongoose.Schema.Types.String,
      unique: true,
      required: true,
    },

    notifications: [{ type: mongoose.Schema.Types.ObjectId, unique: true }],
  },
  { timestamps: true, autoIndex: true, cleanIndexes: true },
);

export const User = mongoose.model("user", userSchema);
export const UsersArchive = mongoose.model("deletedUsers", userSchema);
