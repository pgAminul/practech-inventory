import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import transactionRoutes from "./routes/transactionRoutes.js";
import supplierRoutes from "./routes/supplierRoutes.js";
import customerRoutes from "./routes/customerRoutes.js";
import materialRoutes from "./routes/materialRoutes.js";
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/transactions", transactionRoutes);
app.use("/api/suppliers", supplierRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/materials", materialRoutes);
// Check
app.get("/", (req, res) => {
  res.json({ message: "Practech Backend API is running!" });
});

// Connect to MongoDB with dbName
mongoose
  .connect(process.env.MONGODB_URI, {
    dbName: "pratech",
  })
  .then(() => console.log("✅ MongoDB Connected to pratech database"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
