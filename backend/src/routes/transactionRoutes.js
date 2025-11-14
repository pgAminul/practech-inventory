import express from "express";
import {
  createTransaction,
  getTransactions,
  getDropdowns,
  deleteTransaction,
  getTransactionById,
  updateTransaction,
} from "../controllers/transactionController.js";

const router = express.Router();

// Static routes first
router.get("/dropdowns", getDropdowns);

// Transaction CRUD routes
router.post("/", createTransaction);
router.get("/", getTransactions);
router.get("/:id", getTransactionById);
router.put("/:id", updateTransaction);
router.delete("/", deleteTransaction);

export default router;
