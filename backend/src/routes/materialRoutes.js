import express from "express";
import {
  addMaterial,
  getMaterials,
} from "../controllers/materialController.js";

const router = express.Router();

router.post("/", addMaterial);
router.get("/", getMaterials);

export default router;
