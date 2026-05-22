import BulkDemand from '../models/BulkDemand.js';
import FarmerAvailability from '../models/FarmerAvailability.js';
import FarmerQuota from '../models/FarmerQuota.js';
import User from '../models/User.js';

export const getAssignedBulkOrders = async (req, res) => {
  try {
    const bulkDemands = await BulkDemand.find({
      'assignedFarmers.farmer': req.user._id,
    })
      .populate('product', 'name category unit image')
      .select('-relatedOrders')
      .sort({ deliveryDate: -1 });

    const sanitized = bulkDemands.map((bd) => {
      const obj = bd.toObject();
      const myAssignment = obj.assignedFarmers.find(
        (af) => af.farmer.toString() === req.user._id.toString()
      );
      return {
        ...obj,
        myQuantity: myAssignment?.quantity,
        myStatus: myAssignment?.status,
        assignedFarmers: undefined,
      };
    });

    res.json(sanitized);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAvailability = async (req, res) => {
  try {
    const { product, availableQuantity, date } = req.body;
    const availDate = date ? new Date(date) : new Date();
    availDate.setHours(0, 0, 0, 0);

    let availability = await FarmerAvailability.findOne({
      farmer: req.user._id,
      product,
      date: availDate,
    });

    if (availability) {
      availability.availableQuantity = availableQuantity;
      await availability.save();
    } else {
      availability = await FarmerAvailability.create({
        farmer: req.user._id,
        product,
        availableQuantity,
        date: availDate,
      });
    }

    const populated = await FarmerAvailability.findById(availability._id).populate(
      'product',
      'name category unit'
    );
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAvailability = async (req, res) => {
  try {
    const list = await FarmerAvailability.find({ farmer: req.user._id })
      .populate('product', 'name category unit')
      .sort({ date: -1 });
    res.json(list);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markPrepared = async (req, res) => {
  try {
    const bulkDemand = await BulkDemand.findById(req.params.id);
    if (!bulkDemand) return res.status(404).json({ message: 'Bulk order not found' });

    const assignment = bulkDemand.assignedFarmers.find(
      (af) => af.farmer.toString() === req.user._id.toString()
    );
    if (!assignment) return res.status(403).json({ message: 'Not assigned to you' });

    assignment.status = 'Preparing';
    bulkDemand.status = 'Farmer Preparing';
    await bulkDemand.save();

    res.json({ message: 'Marked as preparing', bulkDemandId: bulkDemand._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const markLoaded = async (req, res) => {
  try {
    const bulkDemand = await BulkDemand.findById(req.params.id);
    if (!bulkDemand) return res.status(404).json({ message: 'Bulk order not found' });

    const assignment = bulkDemand.assignedFarmers.find(
      (af) => af.farmer.toString() === req.user._id.toString()
    );
    if (!assignment) return res.status(403).json({ message: 'Not assigned to you' });

    assignment.status = 'Loaded';
    const allLoaded = bulkDemand.assignedFarmers.every(
      (af) => af.status === 'Loaded' || af.status === 'Ready'
    );
    if (allLoaded) bulkDemand.status = 'Ready for Pickup';
    await bulkDemand.save();

    res.json({ message: 'Marked as loaded', bulkDemandId: bulkDemand._id });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllFarmers = async (req, res) => {
  try {
    const farmers = await User.find({ role: 'farmer' })
      .select('-password')
      .populate('assignedProducts', 'name category');
    res.json(farmers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFarmer = async (req, res) => {
  try {
    const farmer = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'farmer' },
      req.body,
      { new: true }
    )
      .select('-password')
      .populate('assignedProducts', 'name category');
    if (!farmer) return res.status(404).json({ message: 'Farmer not found' });
    res.json(farmer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const setFarmerQuota = async (req, res) => {
  try {
    const { farmer, product, maxDailyQuantity, areaPreference } = req.body;
    let quota = await FarmerQuota.findOne({ farmer, product });
    if (quota) {
      quota.maxDailyQuantity = maxDailyQuantity;
      quota.areaPreference = areaPreference;
      await quota.save();
    } else {
      quota = await FarmerQuota.create({
        farmer,
        product,
        maxDailyQuantity,
        areaPreference,
      });
    }
    const populated = await FarmerQuota.findById(quota._id)
      .populate('farmer', 'name')
      .populate('product', 'name category');
    res.json(populated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getFarmerQuotas = async (req, res) => {
  try {
    const quotas = await FarmerQuota.find()
      .populate('farmer', 'name area')
      .populate('product', 'name category');
    res.json(quotas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
