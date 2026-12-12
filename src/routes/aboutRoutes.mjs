import express from "express";
import { isAdmin } from "../controllers/verifySession.mjs";
import { checkSchema, validationResult } from "express-validator";
import { addProjectInputSchema } from "../schemas/inputSchema/addProjectSchema.mjs";
import { addProject } from "../schemas/mongooseSchema/adProjectLinkSchema.mjs";
import mongoose from "mongoose";
const router = express.Router();
router.post(
  "/projects",
  isAdmin,
  checkSchema(addProjectInputSchema),
  async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      console.log(req.body);
      return res.status(200).send({ err: result.array().at(0).msg });
    }

    const {
      body: { title, details, link, features, stack, repo },
    } = req;
    const project = new addProject({
      title,
      details,
      link,
      features,
      stack,
      repo,
    });
    try {
      await project.save();
      return res.send(project);
    } catch (err) {
      return res.status(500).send({ err: err.message });
    }
  },
);
router.get("/projects", async (req, res) => {
  try {
    const projects = await addProject.find({});
    return res.send(projects);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});
router.get("/projects/:id", async (req, res) => {
  const {
    params: { id },
  } = req;
  try {
    if (!mongoose.isValidObjectId(id)) throw new Error(`invalid project id`);
    const project = await addProject.findById(id);
    if (!project) return res.sendStatus(404);
    console.log(project);
    return res.send(project);
  } catch (err) {
    return res.status(200).send({ err: err.message });
  }
});

router.patch(
  "/projects/:id",
  isAdmin,
  checkSchema(addProjectInputSchema),
  async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty())
      return res.status(400).send({ err: result.array().at(0).msg });
    const {
      params: { id },
      body: { title, details, stack, link, features, repo },
    } = req;
    if (!mongoose.isValidObjectId(id))
      return res.status(400).send({ err: "invalid project id" });
    try {
      const project = await addProject.findByIdAndUpdate(id, {
        $set: {
          title,
          details,
          link,
          stack,
          features,
          repo,
        },
      });
      if (!project) return res.sendStatus(404);
      return res.send(project);
    } catch (err) {}
  },
);
router.delete("/projects/:id", isAdmin, async (req, res) => {
  const {
    params: { id },
  } = req;
  if (!mongoose.isValidObjectId(id))
    return res.status(400).send({ err: "invalid id" });
  try {
    const project = await addProject.findByIdAndDelete(id);
    if (!project) return res.sendStatus(404);
    return res.send(project);
  } catch (err) {
    return res.status(500).send({ err: err.message });
  }
});

export default router;
