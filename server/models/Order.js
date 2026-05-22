import mongoose from 'mongoose';

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema(
  {
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    items: [orderItemSchema],
    totalAmount: { type: Number, required: true },
    deliveryDate: { type: Date, required: true },
    deliveryAddress: { type: String, required: true },
    city: { type: String, required: true },
    area: { type: String, required: true },
    status: {
      type: String,
      enum: [
        'Pending',
        'Grouped',
        'Assigned to Farmer',
        'Farmer Preparing',
        'Picked Up',
        'At Distribution Center',
        'Out for Delivery',
        'Delivered',
        'Cancelled',
      ],
      default: 'Pending',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'failed'],
      default: 'pending',
    },
    bulkDemand: { type: mongoose.Schema.Types.ObjectId, ref: 'BulkDemand' },
    deliveryTrip: { type: mongoose.Schema.Types.ObjectId, ref: 'DeliveryTrip' },
    deliveryNote: { type: String },
  },
  { timestamps: true }
);

const Order = mongoose.model('Order', orderSchema);
export default Order;
