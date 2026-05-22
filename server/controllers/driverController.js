import PickupTrip from '../models/PickupTrip.js';
import DeliveryTrip from '../models/DeliveryTrip.js';
import BulkDemand from '../models/BulkDemand.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

export const getPickups = async (req, res) => {
  try {
    const trips = await PickupTrip.find({ driver: req.user._id })
      .populate({
        path: 'farms.farmer',
        select: 'name address area assignedRoute',
      })
      .populate({
        path: 'bulkDemands',
        select: 'product totalQuantity area status deliveryDate',
        populate: { path: 'product', select: 'name unit category' },
      })
      .sort({ pickupDate: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDeliveries = async (req, res) => {
  try {
    const trips = await DeliveryTrip.find({ driver: req.user._id })
      .populate({
        path: 'orders',
        populate: [
          { path: 'items.product', select: 'name unit' },
          { path: 'customer', select: 'name phone address area deliveryAddress' },
        ],
      })
      .sort({ deliveryDate: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const completePickup = async (req, res) => {
  try {
    const trip = await PickupTrip.findById(req.params.id);
    if (!trip || trip.driver.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    trip.status = 'Completed';
    for (const farm of trip.farms) {
      farm.status = 'Completed';
    }
    await trip.save();

    await BulkDemand.updateMany(
      { _id: { $in: trip.bulkDemands } },
      { status: 'At Distribution Center' }
    );

    await Order.updateMany(
      { bulkDemand: { $in: trip.bulkDemands } },
      { status: 'At Distribution Center' }
    );

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markDelivered = async (req, res) => {
  try {
    const { orderId } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = 'Delivered';
    await order.save();

    const trip = await DeliveryTrip.findById(req.params.id);
    if (trip) {
      const allDelivered = await Order.find({
        _id: { $in: trip.orders },
        status: { $ne: 'Delivered' },
      });
      if (allDelivered.length === 0) {
        trip.status = 'Completed';
        await trip.save();
      }
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markFailedDelivery = async (req, res) => {
  try {
    const { orderId, reason } = req.body;
    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ message: 'Order not found' });

    order.status = 'Cancelled';
    order.deliveryNote = reason;
    await order.save();
    res.json({ message: 'Delivery marked as failed', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllDrivers = async (req, res) => {
  try {
    const drivers = await User.find({ role: 'driver' }).select('-password');
    res.json(drivers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateDriver = async (req, res) => {
  try {
    const driver = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'driver' },
      req.body,
      { new: true }
    ).select('-password');
    if (!driver) return res.status(404).json({ message: 'Driver not found' });
    res.json(driver);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
