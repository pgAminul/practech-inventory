import Material from "../models/Material.js";

// Add new material
export const addMaterial = async (req, res) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });
    const existing = await Material.findOne({ name });
    if (existing)
      return res.status(400).json({ message: "Material already exists" });
    const material = await Material.create({ name });
    res.status(201).json(material);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all materials
export const getMaterials = async (req, res) => {
  try {
    const materials = await Material.find();
    res.json(materials);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
