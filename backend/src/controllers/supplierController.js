import Supplier from "../models/Supplier.js";

// ✅ Add a new supplier
export const addSupplier = async (req, res) => {
  console.log(req)
  try {
    const { name } = req.body;
    if (!name) {
      return res.status(400).json({ message: 'Supplier name is required' });
    }
    const existingSupplier = await Supplier.findOne({ name });
    if (existingSupplier) {
      return res.status(400).json({ message: 'Supplier already exists' });
    }
    const newSupplier = new Supplier({ name });
    await newSupplier.save();
    res.status(201).json({ message: 'Supplier added successfully', supplier: newSupplier });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


// ✅ Get all suppliers (optional helper)
export const getSuppliers = async (req, res) => {
  try {
    const suppliers = await Supplier.find().sort({ name: 1 });
    res.status(200).json(suppliers);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};