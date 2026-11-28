import { Router } from "express";

import { checkSchema, validationResult } from "express-validator";
import { notificationInputSchema } from "../schemas/inputSchema/notificationSchema.mjs";
import { Notification } from "../schemas/mongooseSchema/notificationSchema.mjs";
import { isUserLoggedIn, isAdmin } from "../controllers/verifySession.mjs";
import { User } from "../schemas/mongooseSchema/userSchema.mjs";
import mongoose from "mongoose";
const router = Router();
router.post(
  "/",
  isAdmin,
  checkSchema(notificationInputSchema),
  async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(400).send({ err: result.array().at(0).msg });
    const {
      body: { title, content, user, recieverType },
    } = req;
    const newNotification = {
      title,
      content,
      user,
      recieverType: recieverType || "all",
    };
    if (newNotification.recieverType == "single" && !newNotification.user)
      return res.status(400).send({
        err: "for single user notification user id must be specified",
      });

    try {
      const notification = new Notification(newNotification);
      await notification.save();
      if (newNotification.user && newNotification.recieverType != "all") {
        if (!mongoose.isValidObjectId(notification.user))
          return res
            .status(500)
            .send({ err: "invalid user id while sending notification" });
        try {
          await User.findByIdAndUpdate(user, {
            $push: {
              notifications: notification._id,
            },
          });
          return res.status(200).send(notification);
        } catch (err) {
          return res.status(500).send({ err: err.message });
        }
      }
      return res.status(500).send(notification);
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  },
);
// get currentusers notifications
router.get("/", isUserLoggedIn, async (req, res) => {
  try {
    const forAllNotifications = await Notification.find({
      recieverType: "all",
    });
    const myNotification = await Notification.find({
      user: req.session.passport.user.user._id,
    });
    const allNotifications = [...forAllNotifications, ...myNotification];
    return res.status(200).send(
      allNotifications.sort((a, b) => {
        a.createdAt - b.createdAt;
      }),
    );
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});

// get all notification

router.get("/all", isAdmin, async (req, res) => {
  try {
    const allNotifications = await Notification.find({});

    return res.status(200).send(allNotifications);
  } catch (err) {
    return res.send({ err: err.message }).status(500);
  }
});
export default router;
