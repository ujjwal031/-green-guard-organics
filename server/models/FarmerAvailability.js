import mongoose from 'mongoose';

const farmerAvailabilitySchema = new mongoose.Schema(
  {
    farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    availableQuantity: { type: Number, required: true },
    date: { type: Date, required: true },
  },
  { timestamps: true }
);

const FarmerAvailability = mongoose.model('FarmerAvailability', farmerAvailabilitySchema);
export default FarmerAvailability;
