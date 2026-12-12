import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    title: {
      type: mongoose.Schema.Types.String,
      required: true,
    },
    content: {
      type: mongoose.Schema.Types.String,
      required: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
    },
    recieverType: {
      type: mongoose.Schema.Types.String,
      enum: ["single", "all"],
      default: "single",
    },
    readedList: [{ type: mongoose.Schema.Types.ObjectId }],
    deletedList: [{ type: mongoose.Schema.Types.ObjectId }],
    readed: { type: Boolean, default: false },
    about: {
      subject: {
        type: String,
        enum: ["post", "comment"],
      },
      reportId: {
        type: mongoose.Schema.Types.ObjectId,
      },

      action: {
        type: String,
        enum: ["pending", "deleted"],
        default: "pending",
      },
    },
  },
  { timestamps: true, autoIndex: true, cleanIndexes: true },
);
export const Notification = mongoose.model("notifications", notificationSchema);
