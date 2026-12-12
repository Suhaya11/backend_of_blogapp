import express from "express";
import { isAdmin, isUserLoggedIn } from "../controllers/verifySession.mjs";
import { checkSchema, validationResult } from "express-validator";
import { contactInputSchema } from "../schemas/inputSchema/contactSchema.mjs";
import { Contact } from "../schemas/mongooseSchema/contactSchema.mjs";
import mongoose from "mongoose";
const router = express.Router();
router.post(
  "/",
  isUserLoggedIn,
  checkSchema(contactInputSchema),
  async (req, res) => {
    const {
      body: { subject, message },
    } = req;
    const senderId = req.session.passport.user.user._id;
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(400).send({ err: result.array().at(0).msg });
    const themessage = new Contact({
      subject,
      message,
      sender: req.session.passport.user.user.username,
      senderId,
    });

    try {
      await themessage.save();
      return res.send(themessage);
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  },
);
router.get("/", isAdmin, async (req, res) => {
  try {
    const messages = await Contact.find({});
    return res.send(messages);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
router.get("/:id", isAdmin, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id)) return res.status({ err: "invalid id" });
  try {
    const message = await Contact.findById(id);
    if (!message) return res.sendStatus(404);
    return res.send(message);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
router.delete("/:id", isAdmin, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id)) return res.sendStatus(400);
  try {
    const message = await Contact.findByIdAndDelete(id);
    if (!message) return res.sendStatus(404);
    return res.send(message);
  } catch (err) {
    res.status(500).send({ err: err.message });
  }
});

export default router;
