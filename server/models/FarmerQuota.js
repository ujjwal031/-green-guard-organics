import mongoose from 'mongoose';

const farmerQuotaSchema = new mongoose.Schema(
  {
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    maxDailyQuantity: { type: Number, required: true },
    areaPreference: { type: String },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const FarmerQuota = mongoose.model('FarmerQuota', farmerQuotaSchema);
export default FarmerQuota;
