import express, { json } from "express";
import {
  User,
  UsersArchive,
  userSchema,
} from "../schemas/mongooseSchema/userSchema.mjs";
import { checkSchema, validationResult } from "express-validator";
import { AdduserSchema } from "../schemas/inputSchema/userSchema.mjs";
import mongoose from "mongoose";
import "../stratagies/local-stratagy.mjs";
import passport from "passport";
import { isAdmin, isUserLoggedIn } from "../controllers/verifySession.mjs";
import bcrypt from "bcrypt";
const router = express.Router();

router.get("/", isAdmin, async (req, res) => {
  try {
    const theusers = await User.find();

    return res.send(theusers);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
// get current user's info
router.get("/me", isUserLoggedIn, async (req, res) => {
  try {
    const me = await User.findById(req.session.passport.user.user._id);
    if (!me) return res.sendStatus(404);
    return res.send(me);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
// Adding user api
router.post("/adduser", checkSchema(AdduserSchema), async (req, res) => {
  const {
    body: { password, username, email },
  } = req;
  const result = validationResult(req);
  if (!result.isEmpty()) {
    return res.send({ err: result.array().at(0).msg });
  }
  const hashedPassword = await bcrypt.hash(password, 12);

  const theUser = new User({
    email,
    password: hashedPassword,
    username,
  });
  try {
    const savedUser = await theUser.save();
    return res.status(201).send(savedUser);
  } catch (err) {
    console.log(err);
    return res.status(500).send({ err: err.errmsg });
  }
});
// retrive single user api with id
router.get("/singleuser/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
  } = req;
  console.log("sesson", req.session);
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).send({ error: "invalid id" });
  }
  try {
    const theUser = await User.findById(id);
    console.log(theUser);
    if (!theUser) return res.status(404).send({ error: "user not found" });
    return res.status(200).send(theUser);
  } catch (err) {
    // console.log(err);

    return res.send({ err: err.message });
  }
});
// get user to loging
router.post(
  "/login",
  passport.authenticate("local"),
  // checkSchema(AdduserSchema),
  async (req, res) => {
    // console.log(req.session);
    // const result = validationResult(req);
    // if (!result.isEmpty())
    //   return res.status(400).send({ error: result.array().at(0).msg });
    const { username, password } = req.body;

    try {
      const theUser = await User.findOne({ username }).select(
        "username password",
      );
      console.log(theUser);
      const isPasswordCurrect = await bcrypt.compare(
        password,
        theUser.password,
      );
      console.log(isPasswordCurrect);
      if (!theUser)
        return res.send({ error: "invalid credentials" }).status(404);
      if (!isPasswordCurrect)
        return res.send({ error: "invalid credentials" }).status(404);
      // console.log("from usersroutes", req.session);

      return res.status(200).send(theUser);
    } catch (err) {
      return res.status(401).send({ err: err.message });
    }
  },
);
// edit user details
router.patch("/edit", isUserLoggedIn, async (req, res) => {
  // console.log("this is the passport object", req.session.passport);

  const {
    body: { username, email, password },
    session: {
      passport: {
        user: {
          user: { _id: id },
        },
      },
    },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(401).send({ err: "invalid id" });

  if (id !== req.session.passport?.user?.user?._id)
    return res.status(401).send({ err: "Cannot edit someones Profile" });
  const theuser = await User.findById(id);
  if (!theuser) return res.status(404).send({ err: "something went wrong !!" });
  try {
    const updatedUser = await User.findByIdAndUpdate(id, {
      $set: {
        username,
        email,
        password,
      },
    });
    if (!updatedUser)
      return res.status(500).send({ err: "something went wrong " });
    const currentUserIndb = await User.findById(id);
    if (!currentUserIndb)
      return res.status(404).send({ err: "something went wrong" });
    // req.session.user = currentUserIndb;
    // passport.authenticate("local");
    res.status(200).send(currentUserIndb);
  } catch (err) {
    return res.status(401).send({ err });
  }
});
// log out
router.post("/logout", isUserLoggedIn, async (req, res) => {
  return req.logout((err) => (err ? res.sendStatus(401) : res.sendStatus(200)));
});

// find user by username and password
router.get("/user", async (req, res) => {
  const {
    body: { email, username, password },
  } = req;
  console.log("get user by username");

  try {
    console.log("trying");
    const theUser = await User.findOne({ username });
    console.log(theUser, "user");
    if (!theUser || !(await bcrypt.compare(password, theUser.password)))
      return res.sendStatus(404);
    return res.status(200).send(theUser);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
  console.log("at the end");
});
// delete user by admin
router.delete("/user/:id", isAdmin, async (req, res) => {
  const {
    params: { id },
  } = req;
  try {
    const user = await User.findById(id).select(
      "username password email notification",
    );
    if (!user) return res.status(200).send({ err: "User not found" });
    await User.findByIdAndDelete(id);

    const newDeleteUser = new UsersArchive({
      username: user.username,
      password: user.password,
      email: user.email,
      notifications: user.notifications,
    });
    await newDeleteUser.save();
    return res
      .status(200)
      .send({ res: "Succesfully deleted the user", newDeleteUser });
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});

export default router;
