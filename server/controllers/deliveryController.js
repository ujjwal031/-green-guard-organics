import DeliveryTrip from '../models/DeliveryTrip.js';
import Order from '../models/Order.js';
import BulkDemand from '../models/BulkDemand.js';

export const splitForDelivery = async (req, res) => {
  try {
    const { bulkDemandId } = req.body;
    const bulkDemand = await BulkDemand.findById(bulkDemandId).populate('relatedOrders');
    if (!bulkDemand) return res.status(404).json({ message: 'Bulk demand not found' });

    await Order.updateMany(
      { _id: { $in: bulkDemand.relatedOrders } },
      { status: 'At Distribution Center' }
    );

    bulkDemand.status = 'Split for Delivery';
    await bulkDemand.save();

    res.json({
      message: 'Orders ready for delivery assignment',
      orders: bulkDemand.relatedOrders,
      area: bulkDemand.area,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createDeliveryTrip = async (req, res) => {
  try {
    const { driver, area, orderIds, deliveryDate } = req.body;

    const trip = await DeliveryTrip.create({
      driver,
      area,
      orders: orderIds,
      deliveryDate: deliveryDate || new Date(),
      status: 'Scheduled',
    });

    await Order.updateMany(
      { _id: { $in: orderIds } },
      { status: 'Out for Delivery', deliveryTrip: trip._id }
    );

    const populated = await DeliveryTrip.findById(trip._id)
      .populate('driver', 'name phone')
      .populate({
        path: 'orders',
        populate: [
          { path: 'items.product', select: 'name unit' },
          { path: 'customer', select: 'name phone address area' },
        ],
      });

    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDeliveryTrips = async (req, res) => {
  try {
    const trips = await DeliveryTrip.find()
      .populate('driver', 'name phone assignedRoute')
      .populate({
        path: 'orders',
        populate: [
          { path: 'items.product', select: 'name unit' },
          { path: 'customer', select: 'name phone address area' },
        ],
      })
      .sort({ deliveryDate: -1 });
    res.json(trips);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const startDeliveryTrip = async (req, res) => {
  try {
    const trip = await DeliveryTrip.findById(req.params.id);
    if (!trip) return res.status(404).json({ message: 'Delivery trip not found' });

    trip.status = 'Out for Delivery';
    await trip.save();

    await Order.updateMany(
      { _id: { $in: trip.orders } },
      { status: 'Out for Delivery' }
    );

    res.json(trip);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDistributionQueue = async (req, res) => {
  try {
    const bulkDemands = await BulkDemand.find({
      status: { $in: ['At Distribution Center', 'Picked Up'] },
    })
      .populate('product', 'name category unit')
      .populate({
        path: 'relatedOrders',
        populate: [
          { path: 'items.product', select: 'name unit' },
          { path: 'customer', select: 'name phone address area' },
        ],
      });
    res.json(bulkDemands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
