import express from "express";
import {
  createTransaction,
  getTransactions,
  getDropdowns,
  deleteTransaction,
  getTransactionById, // ✅ নাম পরিবর্তন
  updateTransaction, // ✅ নাম পরিবর্তন
} from "../controllers/transactionController.js";

const router = express.Router();

router.post("/", createTransaction);
router.get("/", getTransactions);
router.get("/:id", getTransactionById); // ✅ Transaction by ID
router.put("/:id", updateTransaction); // ✅ Update Transaction
router.get("/dropdowns", getDropdowns);
router.delete("/", deleteTransaction);

export default router;
