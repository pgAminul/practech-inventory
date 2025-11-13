import mongoose from 'mongoose';

const inventorySchema = new mongoose.Schema({
  materialType: { type: String, required: true },
  unit: { type: String, required: true },
  quantity: { type: Number, default: 0 }
});

inventorySchema.index({ materialType: 1, unit: 1 }, { unique: true });

export default mongoose.model('Inventory', inventorySchema);