import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createDistrict,
  getDistricts,
  getDistrictById,
  updateDistrict,
  deleteDistrict,
} from "../controllers/districtController.js";

const router = express.Router();

router.post("/", authMiddleware, createDistrict);
router.get("/", authMiddleware, getDistricts);
router.get("/:id", authMiddleware, getDistrictById);
router.put("/:id", authMiddleware, updateDistrict);
router.delete("/:id", authMiddleware, deleteDistrict);

export default router;
