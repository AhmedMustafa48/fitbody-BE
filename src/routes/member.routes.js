import express, { Router } from "express";
import {
  getMembers,
  getMember,
  getMemberProfile,
  createMember,
  scanForm,
  updateMember,
  deleteMember,
} from "../controllers/member.controller.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.use(protect);

router.get("/", getMembers);
router.get("/:id/profile", getMemberProfile);
router.get("/:id", getMember);
router.post("/", createMember);
router.post("/scan-form", express.raw({ type: "image/jpeg", limit: "4mb" }), scanForm);
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);

export default router;
