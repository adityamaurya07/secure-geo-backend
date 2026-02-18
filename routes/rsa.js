import express from "express";
import { getKeys } from "../controllers/rsaController.js";

const router = express.Router();

router.get("/", getKeys);

export default router;
