import express from "express";
import { getMaterialById, updateMaterial } from "../controllers/updateMeterial";

const router = express.Router();

// Fetch single material
router.get("/:id", getMaterialById);

// Update material
router.put("/:id", updateMaterial);

export default router;
