import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import BulkDemand from '../models/BulkDemand.js';
import Complaint from '../models/Complaint.js';
import DeliveryTrip from '../models/DeliveryTrip.js';

export const getDashboardStats = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [
      totalCustomers,
      totalFarmers,
      totalDrivers,
      totalProducts,
      todaysOrders,
      pendingBulk,
      openComplaints,
      revenueData,
      demandData,
    ] = await Promise.all([
      User.countDocuments({ role: 'customer' }),
      User.countDocuments({ role: 'farmer' }),
      User.countDocuments({ role: 'driver' }),
      Product.countDocuments(),
      Order.countDocuments({ createdAt: { $gte: today, $lt: tomorrow } }),
      BulkDemand.countDocuments({ status: { $in: ['Created', 'Assigned'] } }),
      Complaint.countDocuments({ status: { $in: ['Open', 'In Progress'] } }),
      Order.aggregate([
        { $match: { paymentStatus: 'paid', status: { $ne: 'Cancelled' } } },
        {
          $group: {
            _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
            revenue: { $sum: '$totalAmount' },
          },
        },
        { $sort: { _id: 1 } },
        { $limit: 7 },
      ]),
      Order.aggregate([
        { $unwind: '$items' },
        {
          $group: {
            _id: '$items.product',
            quantity: { $sum: '$items.quantity' },
          },
        },
        { $lookup: { from: 'products', localField: '_id', foreignField: '_id', as: 'product' } },
        { $unwind: '$product' },
        { $project: { name: '$product.name', quantity: 1 } },
        { $limit: 10 },
      ]),
    ]);

    res.json({
      totalCustomers,
      totalFarmers,
      totalDrivers,
      totalProducts,
      todaysOrders,
      pendingBulk,
      openComplaints,
      revenueChart: revenueData.map((r) => ({ date: r._id, revenue: r.revenue })),
      demandChart: demandData.map((d) => ({ name: d.name, quantity: d.quantity })),
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDemandReport = async (req, res) => {
  try {
    const report = await Order.aggregate([
      { $unwind: '$items' },
      {
        $group: {
          _id: { product: '$items.product', area: '$area' },
          totalQuantity: { $sum: '$items.quantity' },
          orderCount: { $sum: 1 },
        },
      },
      { $lookup: { from: 'products', localField: '_id.product', foreignField: '_id', as: 'product' } },
      { $unwind: '$product' },
      {
        $project: {
          productName: '$product.name',
          category: '$product.category',
          area: '$_id.area',
          totalQuantity: 1,
          orderCount: 1,
        },
      },
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmerSupplyReport = async (req, res) => {
  try {
    const report = await BulkDemand.aggregate([
      { $unwind: '$assignedFarmers' },
      {
        $group: {
          _id: '$assignedFarmers.farmer',
          totalSupply: { $sum: '$assignedFarmers.quantity' },
        },
      },
      { $lookup: { from: 'users', localField: '_id', foreignField: '_id', as: 'farmer' } },
      { $unwind: '$farmer' },
      { $project: { farmerName: '$farmer.name', totalSupply: 1, area: '$farmer.area' } },
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDeliveryPerformance = async (req, res) => {
  try {
    const delivered = await Order.countDocuments({ status: 'Delivered' });
    const cancelled = await Order.countDocuments({ status: 'Cancelled' });
    const outForDelivery = await Order.countDocuments({ status: 'Out for Delivery' });
    const trips = await DeliveryTrip.countDocuments({ status: 'Completed' });

    res.json({
      delivered,
      cancelled,
      outForDelivery,
      completedTrips: trips,
      successRate: delivered + cancelled > 0 ? ((delivered / (delivered + cancelled)) * 100).toFixed(1) : 0,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAreaWiseOrders = async (req, res) => {
  try {
    const report = await Order.aggregate([
      {
        $group: {
          _id: '$area',
          orderCount: { $sum: 1 },
          revenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { orderCount: -1 } },
    ]);
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getComplaintSummary = async (req, res) => {
  try {
    const summary = await Complaint.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);
    res.json(summary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
