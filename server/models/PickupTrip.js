import mongoose from 'mongoose';

const farmStopSchema = new mongoose.Schema({
  farmer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  bulkDemands: [{ type: mongoose.Schema.Types.ObjectId, ref: 'BulkDemand' }],
  status: {
    type: String,
    enum: ['Pending', 'Completed'],
    default: 'Pending',
  },
});

const pickupTripSchema = new mongoose.Schema(
  {
    driver: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vehicleNumber: { type: String, required: true },
    farms: [farmStopSchema],
    bulkDemands: [{ type: mongoose.Schema.Types.ObjectId, ref: 'BulkDemand' }],
    status: {
      type: String,
      enum: ['Scheduled', 'In Progress', 'Completed'],
      default: 'Scheduled',
    },
    pickupDate: { type: Date, required: true },
  },
  { timestamps: true }
);

const PickupTrip = mongoose.model('PickupTrip', pickupTripSchema);
export default PickupTrip;
