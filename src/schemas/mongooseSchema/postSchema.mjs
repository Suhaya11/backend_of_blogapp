import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: mongoose.Schema.Types.String,
      required: true,
    },
    body: {
      type: mongoose.Schema.Types.String,
      required: true,
    },
    poster: {
      type: mongoose.Schema.Types.String,
      required: true,
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId }],
    dislikes: [{ type: mongoose.Schema.Types.ObjectId }],
    commentCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
    autoIndex: true,
    cleanIndexes: true,
  },
);
export const Post = mongoose.model("Post", postSchema);
