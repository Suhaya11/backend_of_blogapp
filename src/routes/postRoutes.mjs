import express from "express";
import { checkSchema, validationResult } from "express-validator";
import { postSchema } from "../schemas/inputSchema/postSchema.mjs";
import { Post } from "../schemas/mongooseSchema/postSchema.mjs";
import mongoose from "mongoose";
import { isUserLoggedIn } from "../controllers/verifySession.mjs";
import { Comment } from "../schemas/mongooseSchema/postReactionSchema.mjs";

const router = express.Router();

//add post

router.post("/", isUserLoggedIn, checkSchema(postSchema), async (req, res) => {
  const result = validationResult(req);
  if (!result.isEmpty())
    return res.status(401).send({ err: result.array().at(0).msg });
  const poster = req.session?.passport?.user?.user.username;

  const {
    body: { title, body },
  } = req;

  try {
    const addedPost = new Post({
      title,
      body,
      poster,

      likes: [],
      dislikes: [],
    });
    await addedPost.save();
    const savedPost = await Post.findById(addedPost._id).select(
      "title body createdAt likes dislikes commentCount",
    );
    res.status(200).send(savedPost);
  } catch (err) {
    console.log(err);
    return res.status(401).send({ err: err.message });
  }
});
// get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find({})
      .select("title body poster createdAt likes dislikes commentCount")
      .sort({ createdAt: -1 });
    return res.status(200).send(posts);
  } catch (err) {
    return res.send({ err: err.message });
  }
});
// get a post by id

router.get("/find/:id", async (req, res) => {
  const {
    params: { id },
  } = req;

  if (!mongoose.isValidObjectId(id))
    return res.status(300).send({ err: "invalid id " });

  const thePost = await Post.findOne({ _id: id });
  if (!thePost) return res.status(404).send({ err: "not found" });
  try {
    const comments = await Comment.find({ postId: thePost._id });
    const post = { ...thePost._doc, comments };
    return res.status(200).send({
      post,
    });
  } catch (err) {
    return res.status(500).send({ err: "something went wrong" });
  }
});
// get all post by current ser
router.get("/myPosts", isUserLoggedIn, async (req, res) => {
  try {
    const usersPosts = await Post.find({
      poster: req?.session?.passport?.user?.user.username,
    }).sort({ createdAt: -1 });
    return res.status(200).send(usersPosts);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});

//edit a post by its id
router.patch(
  "/:id",
  isUserLoggedIn,
  checkSchema(postSchema),
  async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(400).send(result.array().at(0).msg);
    const {
      body: { title, body: postBody },
      params: { id },
    } = req;
    const thePost = await Post.findById(id);
    if (!thePost) return res.status(404).send({ err: "not found" });
    if (thePost.poster != req.session?.passport?.user?.user?.username)
      return res.status(401).send({
        err: "cannot edit someones post",
      });
    try {
      await Post.findByIdAndUpdate(id, {
        $set: {
          title,
          body: postBody,
        },
      });

      const updatedPost = await Post.findById(id);
      return res.status(200).send(updatedPost);
    } catch (err) {
      return res.status(400).send({ err: err.message });
    }
  },
);
// delete post by its id
router.delete("/:id", isUserLoggedIn, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(401).send({ err: "invalid id" });
  const thePost = await Post.findOne({ _id: id });
  if (!thePost) return res.status(404).send({ err: "not found" });
  if (thePost.poster != req?.session?.passport?.user?.user.username)
    return res.status(401).send({ err: "cannot delete someones post" });
  const deletedPost = await Post.findOneAndDelete({ _id: id });
  if (!deletedPost)
    return res.status(401).send({ err: "something went wrong" });
  return res.status(200).send(deletedPost);
});
//

export default router;
