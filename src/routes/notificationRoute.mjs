import { Router } from "express";

import { checkSchema, validationResult } from "express-validator";
import { notificationInputSchema } from "../schemas/inputSchema/notificationSchema.mjs";
import { Notification } from "../schemas/mongooseSchema/notificationSchema.mjs";
import { isUserLoggedIn, isAdmin } from "../controllers/verifySession.mjs";
import { User } from "../schemas/mongooseSchema/userSchema.mjs";
import mongoose from "mongoose";
const router = Router();
// add notification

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
    if (
      newNotification.recieverType == "single" &&
      !mongoose.isValidObjectId(newNotification.user)
    )
      return res.status(400).send({
        err: "invalid user id for single notification",
      });

    try {
      const notification = new Notification(newNotification);
      await notification.save();
      if (
        mongoose.isValidObjectId(newNotification.user) &&
        newNotification.recieverType != "all"
      ) {
        try {
          await User.findByIdAndUpdate(user, {
            $push: {
              notifications: notification._id,
            },
          });
          return res.send(notification);
        } catch (err) {
          return res.status(500).send({ err: err.message });
        }
      }
      return res.send(notification);
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  },
);
// get currentusers notifications
router.get("/", isUserLoggedIn, async (req, res) => {
  const user = req.session.passport.user.user._id;
  try {
    const forAllNotifications = await Notification.find({
      recieverType: "all",
    });
    const myNotification = await Notification.find({
      user,
    });
    const allNotifications = [...forAllNotifications, ...myNotification];
    return res.status(200).send(
      allNotifications
        .sort((a, b) => {
          a.createdAt - b.createdAt;
        })
        .map((noti) => {
          if (noti.readedList.includes(user)) {
            noti.readed = true;
            return noti;
          } else return noti;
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
// get single notification and rander it readed
router.get("/find/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
  } = req;
  const userId = req.session.passport.user.user._id;
  if (!mongoose.isValidObjectId(id)) return res.sendStatus(400);
  try {
    let Thenotification = await Notification.findById(id);
    if (Thenotification.readedList.includes(userId)) {
    } else {
      Thenotification = await Notification.findByIdAndUpdate(id, {
        $push: {
          readedList: userId,
        },
      });
    }
    // make sure readed user id is just added onece

    if (!Thenotification) return res.sendStatus(404);
    Thenotification.readed = true;
    return res.send(Thenotification);
  } catch (err) {
    res.status(500).send({ err: err.message });
  }
});

export default router;
