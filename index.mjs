import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import usersRouter from "./src/routes/usersRoutes.mjs";
import session from "express-session";
import cookieParser from "cookie-parser";
import MongoStore from "connect-mongo";
import passport from "passport";
import postRouter from "./src/routes/postRoutes.mjs";
import reactionRoute from "./src/routes/reactionRoutes.mjs";
import reportRouter from "./src/routes/reportRoutes.mjs";
import adminRoute from "./src/routes/adminRoute.mjs";
import notificationRoute from "./src/routes/notificationRoute.mjs";
import { initializeAdmin } from "./src/controllers/initializeAdmin.mjs";
import aboutRoute from "./src/routes/aboutRoutes.mjs";
import contactRouter from "./src/routes/contactRoute.mjs";
const PORT = process.env.PORT || 3002;

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser(process.env.COOKIEPARSER_SECRET));
// app.use(
//   session({
//     secret: "this is the secret",
//     cookie: { maxAge: 600000 },
//     saveUninitialized: true,
//     resave: false,
//     store: MongoStore.create({
//       client: mongoose.connection.getClient(),
//     }),
//   }),
// );

app.use(express.json());

// connect to db
mongoose
  .connect(process.env.MONGO_URI)

  .then(() => {
    app.listen(PORT, () => {
      console.log("Listening on port ", PORT);
    });
  })
  .then(initializeAdmin())
  .catch((err) => {
    console.log(err);
  });

app.use(
  session({
    secret: process.env.SESSION_SECRET,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
      secure: false,
      sameSite: "lax",
      httpOnly: true,
    },
    resave: false,

    saveUninitialized: false,
    store: MongoStore.create({
      client: mongoose.connection.getClient(),
    }),
  }),
);
app.use(passport.initialize());
app.use(passport.session());
app.use("/api/yanargizo", adminRoute);
app.use("/api/users", usersRouter);
app.use("/api/posts", postRouter);
app.use("/api/post/reaction", reactionRoute);
app.use("/api/reports", reportRouter);
app.use("/api/notification", notificationRoute);
app.use("/api/contact", contactRouter);
app.use("/api/about", aboutRoute);
app.get("/", (req, res) => {
  if (!req.session.cookie.path) {
    req.session.visited = true;
  }
  return res.sendStatus(200);
});
app.get("/i", async (req, res) => {
  if (
    !req.session?.passport?.user?.user._id ||
    !req.isAuthenticated() ||
    !mongoose.isValidObjectId(req.session?.passport?.user?.user?._id)
  ) {
    return res.status(200).json({ loggedIn: false });
  }

  return res.status(200).json({
    loggedIn: true,
    userType: req.session.passport.user.type,
    user: req.session.passport.user.user.username,
  });
});
