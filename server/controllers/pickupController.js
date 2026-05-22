import PickupTrip from '../models/PickupTrip.js';
import BulkDemand from '../models/BulkDemand.js';
import Order from '../models/Order.js';

export const createPickupTrip = async (req, res) => {
  try {
    const { driver, vehicleNumber, farms, bulkDemandIds, pickupDate } = req.body;

    const trip = await PickupTrip.create({
      driver,
      vehicleNumber,
      farms: farms || [],
      bulkDemands: bulkDemandIds || [],
      pickupDate: pickupDate || new Date(),
      status: 'Scheduled',
    });

    if (bulkDemandIds?.length) {
      await BulkDemand.updateMany(
        { _id: { $in: bulkDemandIds } },
        { status: 'Picked Up', pickupTrip: trip._id }
      );
      await Order.updateMany(
        { bulkDemand: { $in: bulkDemandIds } },
        { status: 'Picked Up' }
      );
    }

    const populated = await PickupTrip.findById(trip._id)
      .populate('driver', 'name phone')
      .populate('farms.farmer', 'name area address')
      .populate({
        path: 'bulkDemands',
        populate: { path: 'product', select: 'name unit' },
      });

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPickupTrips = async (req, res) => {
  try {
    const trips = await PickupTrip.find()
      .populate('driver', 'name phone assignedRoute')
      .populate('farms.farmer', 'name area address')
      .populate({
        path: 'bulkDemands',
        populate: { path: 'product', select: 'name unit category' },
      })
      .sort({ pickupDate: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePickupTrip = async (req, res) => {
  try {
    const trip = await PickupTrip.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate('driver', 'name phone')
      .populate('farms.farmer', 'name area');
    if (!trip) return res.status(404).json({ message: 'Pickup trip not found' });
    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const startPickupTrip = async (req, res) => {
  try {
    const trip = await PickupTrip.findByIdAndUpdate(
      req.params.id,
      { status: 'In Progress' },
      { new: true }
    );
    if (!trip) return res.status(404).json({ message: 'Pickup trip not found' });
    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
