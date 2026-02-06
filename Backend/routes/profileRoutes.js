import express from "express";
import {
  createProfile,
  getProfile,
  updateProfile,
  getProjectsBySkill,
  getTopSkills,
  search
} from "../controllers/profileController.js";

const router = express.Router();

router.post("/profile", createProfile);
router.get("/profile", getProfile);
router.put("/profile", updateProfile);

router.get("/projects", getProjectsBySkill);
router.get("/skills/top", getTopSkills);
router.get("/search", search);

export default router;
