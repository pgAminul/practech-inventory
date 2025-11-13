import Material from "../models/Material.js";
export const updateMaterial = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description } = req.body;

    const updatedMaterial = await Material.findByIdAndUpdate(
      id,
      { name, description },
      { new: true, runValidators: true }
    );

    if (!updatedMaterial) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json({
      message: "Material updated successfully",
      updatedMaterial,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Material by ID
export const getMaterialById = async (req, res) => {
  try {
    const { id } = req.params;

    const material = await Material.findById(id);
    if (!material) {
      return res.status(404).json({ message: "Material not found" });
    }

    res.status(200).json(material);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
