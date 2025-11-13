import Transaction from "../models/Transaction.js";
import Inventory from "../models/Inventory.js";
import Supplier from "../models/Supplier.js";
import Customer from "../models/Customer.js";
import Material from "../models/Material.js";

// Create Transaction
export const createTransaction = async (req, res) => {
  const {
    userName,
    action,
    supplier,
    customer,
    materialType,
    partNumber,
    partName,
    specification,
    quantity,
    unit,
    referenceNumber,
    remark,
  } = req.body;

  try {
    // Auto-create dropdown entries if new
    if (action === "IN" && supplier) {
      await Supplier.findOneAndUpdate(
        { name: supplier },
        { $setOnInsert: { name: supplier } },
        { upsert: true }
      );
    }
    if (action === "OUT" && customer) {
      await Customer.findOneAndUpdate(
        { name: customer },
        { $setOnInsert: { name: customer } },
        { upsert: true }
      );
    }
    if (materialType) {
      await Material.findOneAndUpdate(
        { name: materialType },
        { $setOnInsert: { name: materialType } },
        { upsert: true }
      );
    }
    // Save transaction
    const transaction = await Transaction.create({
      userName,
      action,
      supplier,
      customer,
      materialType,
      partNumber,
      partName,
      specification,
      quantity,
      unit,
      referenceNumber,
      remark,
    });
    // Update inventory
    const delta = action === "IN" ? quantity : -quantity;
    await Inventory.findOneAndUpdate(
      { materialType, unit },
      { $inc: { quantity: delta } },
      { upsert: true, setDefaultsOnInsert: true }
    );
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get All Transactions + Search
export const getTransactions = async (req, res) => {
  try {
    const { search } = req.query;
    console.log(search);
    let query = {};

    if (search) {
      const regex = new RegExp(search, "i");
      query.$or = [
        { partName: regex },
        { referenceNumber: regex },
        { partNumber: regex },
        { materialType: regex },
      ];
    }
    const transactions = await Transaction.find(query).sort({ createdAt: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Dropdown Options
export const getDropdowns = async (req, res) => {
  try {
    const [suppliers, customers, materials] = await Promise.all([
      Supplier.find().sort("name"),
      Customer.find().sort("name"),
      Material.find().sort("name"),
    ]);
    res.json({
      suppliers: suppliers.map((s) => s.name),
      customers: customers.map((c) => c.name),
      materials: materials.map((m) => m.name),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete single or multiple transactions
export const deleteTransaction = async (req, res) => {
  try {
    const { ids } = req.body; // array of transaction IDs
    await Transaction.deleteMany({ _id: { $in: ids } });
    res.json({ message: "Transaction(s) deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Update Material
// Update Transaction (not Material)
export const updateTransaction = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!updatedTransaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json({
      message: "Transaction updated successfully",
      updatedTransaction,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Transaction by ID
export const getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;

    const transaction = await Transaction.findById(id);
    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
