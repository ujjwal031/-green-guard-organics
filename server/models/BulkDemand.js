import mongoose from 'mongoose';

const assignedFarmerSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  quantity: { type: Number, required: true },
  status: {
    type: String,
    enum: ['Assigned', 'Preparing', 'Ready', 'Loaded'],
    default: 'Assigned',
  },
});

const bulkDemandSchema = new mongoose.Schema(
  {
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
    totalQuantity: { type: Number, required: true },
    deliveryDate: { type: Date, required: true },
    area: { type: String, required: true },
    relatedOrders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
    assignedFarmers: [assignedFarmerSchema],
    status: {
      type: String,
      enum: [
        'Created',
        'Assigned',
        'Farmer Preparing',
        'Ready for Pickup',
        'Picked Up',
        'At Distribution Center',
        'Split for Delivery',
      ],
      default: 'Created',
    },
    pickupTrip: { type: mongoose.Schema.Types.ObjectId, ref: 'PickupTrip' },
  },
  { timestamps: true }
);

const BulkDemand = mongoose.model('BulkDemand', bulkDemandSchema);
export default BulkDemand;
