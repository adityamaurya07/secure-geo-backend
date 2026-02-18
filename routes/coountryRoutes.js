import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import {
  createCountry,
  getCountries,
  deleteCountry,
  updateCountry,
} from "../controllers/countryController.js";

const router = express.Router();

router.post("/", authMiddleware, createCountry);
router.get("/", authMiddleware, getCountries);
router.delete("/:id", authMiddleware, deleteCountry);
router.put("/:id", authMiddleware, updateCountry);

export default router;
