import BulkDemand from '../models/BulkDemand.js';
import groupOrders from '../utils/groupOrders.js';
import assignFarmers from '../utils/assignFarmers.js';
import Order from '../models/Order.js';

export const generateBulkDemands = async (req, res) => {
  try {
    const { deliveryDate } = req.body;
    const date = deliveryDate ? new Date(deliveryDate) : new Date();
    const result = await groupOrders(date);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getBulkDemands = async (req, res) => {
  try {
    const { status, area, date } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (area) filter.area = area;
    if (date) {
      const start = new Date(date);
      start.setHours(0, 0, 0, 0);
      const end = new Date(date);
      end.setHours(23, 59, 59, 999);
      filter.deliveryDate = { $gte: start, $lte: end };
    }

    const bulkDemands = await BulkDemand.find(filter)
      .populate('product', 'name category unit image')
      .populate('assignedFarmers.farmer', 'name area assignedRoute')
      .populate('relatedOrders', 'status totalAmount area')
      .sort({ deliveryDate: -1 });

    res.json(bulkDemands);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const assignFarmersToDemand = async (req, res) => {
  try {
    const bulkDemand = await assignFarmers(req.params.id);
    const populated = await BulkDemand.findById(bulkDemand._id)
      .populate('product', 'name category unit')
      .populate('assignedFarmers.farmer', 'name area');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateBulkDemandStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bulkDemand = await BulkDemand.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate('product', 'name category unit')
      .populate('assignedFarmers.farmer', 'name area');

    if (!bulkDemand) return res.status(404).json({ message: 'Bulk demand not found' });

    const statusOrderMap = {
      'Farmer Preparing': 'Farmer Preparing',
      'Ready for Pickup': 'Farmer Preparing',
      'Picked Up': 'Picked Up',
      'At Distribution Center': 'At Distribution Center',
      'Split for Delivery': 'At Distribution Center',
    };

    if (statusOrderMap[status]) {
      await Order.updateMany(
        { _id: { $in: bulkDemand.relatedOrders } },
        { status: statusOrderMap[status] }
      );
    }

    res.json(bulkDemand);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
