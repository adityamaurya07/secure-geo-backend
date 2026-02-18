import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createState,
  getStates,
  updateState,
  deleteState,
} from "../controllers/stateController.js";

const router = express.Router();

router.post("/", authMiddleware, createState);
router.get("/", authMiddleware, getStates);
router.put("/:id", authMiddleware, updateState);
router.delete("/:id", authMiddleware, deleteState);

export default router;
