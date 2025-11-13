import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userName: { type: String, required: true },
  action: { type: String, enum: ['IN', 'OUT'], required: true },
  supplier: { type: String },
  customer: { type: String },
  materialType: { type: String },
  partNumber: { type: String },
  partName: { type: String },
  specification: { type: String },
  quantity: { type: Number, required: true },
  unit: { type: String, required: true },
  referenceNumber: { type: String, required: true },
  remark: { type: String },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Transaction', transactionSchema);