import express from "express";
import { Comment } from "../schemas/mongooseSchema/postReactionSchema.mjs";
import {
  CommentReport,
  postReport,
} from "../schemas/mongooseSchema/repostSchema.mjs";
import { checkSchema, validationResult } from "express-validator";
import { reportInputSchema } from "../schemas/inputSchema/reportSchema.mjs";
import { isAdmin, isUserLoggedIn } from "../controllers/verifySession.mjs";
import mongoose from "mongoose";
import { Post } from "../schemas/mongooseSchema/postSchema.mjs";
import { Notification } from "../schemas/mongooseSchema/notificationSchema.mjs";
import { User } from "../schemas/mongooseSchema/userSchema.mjs";
const router = express.Router();
// get all reports
router.get("/", isAdmin, async (req, res) => {
  const commentReports = await CommentReport.find({});
  const postReports = await postReport.find({});
  return res.status(200).send([...commentReports, ...postReports]);
});
//report comment
router.post(
  "/comment",
  isUserLoggedIn,
  checkSchema(reportInputSchema),
  async (req, res) => {
    const reporter = req.session.passport.user.user.username;
    const {
      body: { commentId, reason },
    } = req;
    console.log(commentId, "commentID", reason, "reason");
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(401).send({ err: result.array().at(0).msg });
    try {
      const prevReport = await CommentReport.findOne({ commentId, reporter });
      if (prevReport)
        return res.status(200).send({
          res: "Alrady reported under review you can delete it and add new report",
          prevReport,
        });

      const theComment = await Comment.findById(commentId);
      if (!theComment)
        return res.status(404).send({ err: "Comment unvailable" });
      console.log(reason);
      const theReport = new CommentReport({
        reason,
        commentId,
        reporter,
        status: "pending",
      });
      console.log(theReport, "the report");
      try {
        // console.log("sending");
        const reportSend = await theReport.save();
        // console.log("sent", reportSend);
        if (!reportSend)
          return res.status(404).send({ err: "somenthing went wrong" });
        await Notification.insertOne({
          title: "Comment Report Sent",
          content: `You succesfully reported comment  "${theComment.message}" by ${theComment.commenter} and your reason is  ${reason}`,
          recieverType: "single",
          user: req.session.passport.user.user._id,
          about: {
            subject: "comment",
            reportId: reportSend._id,
          },
        });

        return res.status(200).send(reportSend);
      } catch (err) {
        // console.log("iner eroor handler", err);
        return res.send({ err: err.message });
      }
    } catch (err) {
      // console.log("outer error handler");
      return res.send({ err: err.message || "unknown error" });
    }
  },
);
router.get("/comment/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(400).send({ err: "invalid report id" });
  try {
    const theReport = await CommentReport.findById(id);
    if (!theReport) return res.sendStatus(404);
    return res.send(theReport);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
// delete report of comment
router.delete("/comment/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
    body,
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(401).send({ err: "invalid Id" });
  const reporter = req.session.passport.user.user.username;
  try {
    const theReport = await CommentReport.findById(id);
    if (!theReport) return res.status(404).send({ err: "report not found" });
    if (theReport.reporter != reporter)
      return res.status(401).send({
        err: "Cannot delete someone's report",
      });
    await CommentReport.findByIdAndDelete(id);
    await Notification.findByIdAndUpdate(body.theId, {
      $set: {
        "about.action": "deleted",
      },
    });
    return res.status(200).send({
      deletedReport: theReport,
      res: "report is deleted you can make another report if you're not satisfied with this decision",
    });
  } catch (err) {
    return res.status(500).send({ err });
  }
});
//get comment reports
router.get("/comment", isAdmin, async (req, res) => {
  try {
    const commentReports = await CommentReport.find({});
    return res.status(200).send(commentReports);
  } catch (err) {
    return res.status(500).send({ err });
  }
});
// report post
router.post(
  "/post",
  isUserLoggedIn,
  checkSchema(reportInputSchema),
  async (req, res) => {
    const reporter = req.session.passport.user.user.username;
    const {
      body: { postId, reason },
    } = req;
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(401).send({ err: result.array().at(0).msg });
    try {
      const prevReport = await postReport.findOne({ postId, reporter });
      if (prevReport)
        return res.status(200).send({
          res: "Alrady reported under review you can delete it and add new report",
          prevReport,
        });

      const theComment = await Post.findById(postId);
      if (!theComment)
        return res.status(404).send({ err: "Comment unvailable" });

      const reportObjec = {
        reason,
        postId,
        reporter,
        status: "pending",
      };
      const theReport = new postReport(reportObjec);
      try {
        // console.log("sending");
        const reportSend = await theReport.save();
        // console.log("created", reportObjec, "sent", reportSend);
        if (!reportSend)
          return res.status(404).send({ err: "somenthing went wrong" });

        await Notification.insertOne({
          about: {
            subject: "post",
            reportId: theReport._id,
          },
          title: "Post Report Sent",
          content: `You succesfully reported post titled ${theComment.title} by ${theComment.poster} and your reason is  ${reason}`,
          recieverType: "single",
          user: req.session.passport.user.user._id,
        });

        return res.status(200).send(reportSend);
      } catch (err) {
        // console.log("iner eroor handler", err);
        return res.sendStatus(300);
      }
    } catch (err) {
      // console.log("outer error handler");
      return res.status(200).send({ err: err || "unknown error" });
    }
  },
);
// delete report of post
router.delete("/post/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
    body,
  } = req;

  if (!mongoose.isValidObjectId(id))
    return res.status(401).send({ err: "invalid Id" });
  const reporter = req.session.passport.user.user.username;
  try {
    const theReport = await postReport.findById(id);
    if (!theReport) return res.status(404).send({ err: "report not found" });
    if (theReport.reporter != reporter)
      return res.status(401).send({
        err: "Cannot delete someone's report",
      });
    await Notification.findByIdAndUpdate(body.theId, {
      $set: {
        "about.action": "deleted",
      },
    });

    await postReport.findByIdAndDelete(id);

    return res.status(200).send({
      deletedReport: theReport,
      res: "report is deleted you can make another report if you're not satisfied with this decision",
    });
  } catch (err) {
    return res.status(500).send({ err });
  }
});
//get posts reports
router.get("/post", isAdmin, async (req, res) => {
  try {
    const postReports = await postReport.find({});
    return res.status(200).send(postReports);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
router.get("/post/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(400).send({ err: "invalid report id" });
  try {
    const theReport = await postReport.findById(id);
    if (!theReport) return res.sendStatus(404);
    return res.send(theReport);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});

router.patch("/review/:id", isAdmin, async (req, res) => {
  const {
    body: { status, adminMessage },
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(401).send({ err: "invalid Id" });
  console.log(status, "staus", adminMessage, "admin message");
  if (status === "decline") {
    // use encryption for the accept and declined words
    try {
      const findCommentReport = await CommentReport.findById(id);
      const findPostReport = await postReport.findById(id);
      if (!findCommentReport && !findPostReport)
        return res.status(404).send({ err: "report not found" });
      if (findCommentReport && findPostReport)
        return res
          .status(500)
          .send({ err: "two reports with the same id something went wrong" });
      if (findCommentReport) {
        await CommentReport.findByIdAndUpdate(id, {
          $set: {
            status: "declined",
            adminMessage,
          },
        });
        const user = await User.findOne({
          username: findCommentReport.reporter,
        });
        try {
          await Notification.insertOne({
            title: "Comment Report Declined",
            content: adminMessage,
            recieverType: "single",
            user,
            readedList: [],
            readed: false,
          });
        } catch (err) {
          console.log(err.message);
        }
        const updatedReport = await CommentReport.findById(id);

        const originalComment = await Comment.findById(
          findCommentReport.commentId,
        );
        return res
          .status(200)
          .send({ theComment: originalComment, updatedReport });
      }
      if (findPostReport) {
        await postReport.findByIdAndUpdate(id, {
          $set: {
            status: "declined",
            adminMessage,
          },
        });
        const user = await User.findOne({ username: findPostReport.reporter });
        await Notification.insertOne({
          title: "Post Report Declined",
          content: adminMessage,
          recieverType: "single",
          user: user._id,
          readedList: [],
          readed: false,
        });
        const updatedReport = await postReport.findById(id);
        const originalPost = await Post.findById(findPostReport.postId);
        return res.status(200).send({ originalPost, updatedReport });
      }
      throw new Error("something went wrong");
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  } else if (status === "accept") {
    try {
      const findCommentReport = await CommentReport.findById(id);
      const findPostReport = await postReport.findById(id);
      if (!findCommentReport && !findPostReport)
        return res.status(404).send({ err: "report not found" });
      if (findCommentReport && findPostReport)
        return res
          .status(500)
          .send({ err: "two reports with the same id something went wrong" });
      if (findCommentReport) {
        await CommentReport.findByIdAndUpdate(id, {
          $set: {
            status: "accepted",
          },
        });
        try {
          const updatedReport = await CommentReport.findById(id);
          const originalComment = await Comment.findById(
            findCommentReport.commentId,
          );
          await Comment.findByIdAndUpdate(updatedReport.postId, {
            $set: {
              title: "Reported",
              body: "This post was removed by admin due to it's violation to the community standard ",
            },
          });
          const user = await User.findOne({
            username: findCommentReport.reporter,
          });
          console.log(findCommentReport);
          await Notification.insertOne({
            title: "Comment Report Accepted",
            content: adminMessage,
            recieverType: "single",
            user: user._id,
            readedList: [],
            readed: false,
          });
          const removedComment = await Post.findById(updatedReport.postId);

          return res
            .status(200)
            .send({ originalComment, removedComment, updatedReport });
        } catch (err) {
          return res.status(500).send(err.message);
        }
      }
      if (findPostReport) {
        await postReport.findByIdAndUpdate(id, {
          $set: {
            status: "accepted",
          },
        });

        try {
          const updatedReport = await postReport.findById(id);
          const originalPost = await Post.findById(findPostReport.postId);
          await Post.findByIdAndUpdate(updatedReport.postId, {
            $set: {
              title: "Reported",
              body: "This post was removed by admin due to it's violation to the community standard ",
            },
          });
          const user = await User.findOne({
            username: findPostReport.reporter,
          });
          try {
            await Notification.insertOne({
              title: "Post Report Accepted",
              content: adminMessage,
              recieverType: "single",
              user: user._id,
              readedList: [],
              readed: false,
            });
          } catch (err) {
            console.log(err.message);
          }
          const removedPost = await Post.findById(updatedReport.postId);

          return res
            .status(200)
            .send({ originalPost, removedPost, updatedReport });
        } catch (err) {
          console.log(err.message);
          return res.status(500).send(err.message);
        }
      }
      throw new Error("something went wrong");
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  } else return res.status(401).send({ err: "invalid command" });
});

// get my reports
router.get("/myReports", isUserLoggedIn, async (req, res) => {
  try {
    const postReports = await postReport.find({
      reporter: req.session.passport.user.user.username,
    });
    const commentReports = await CommentReport.find({
      reporter: req.session.passport.user.user.username,
    });
    return res.status(200).send({ postReports, commentReports });
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
export default router;

// let continue here and ensure the working of comment report deletion from notification
