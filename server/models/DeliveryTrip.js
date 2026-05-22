import mongoose from 'mongoose';

const deliveryTripSchema = new mongoose.Schema(
  {
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    area: { type: String, required: true },
    orders: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Order' }],
    status: {
      type: String,
      enum: ['Scheduled', 'Out for Delivery', 'Completed'],
      default: 'Scheduled',
    },
    deliveryDate: { type: Date, required: true },
  },
  { timestamps: true }
);

const DeliveryTrip = mongoose.model('DeliveryTrip', deliveryTripSchema);
export default DeliveryTrip;
