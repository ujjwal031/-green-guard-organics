import BulkDemand from '../models/BulkDemand.js';
import FarmerQuota from '../models/FarmerQuota.js';
import FarmerAvailability from '../models/FarmerAvailability.js';
import User from '../models/User.js';
import Order from '../models/Order.js';

const assignFarmers = async (bulkDemandId) => {
  const bulkDemand = await BulkDemand.findById(bulkDemandId).populate('product');
  if (!bulkDemand) throw new Error('Bulk demand not found');

  let remainingQty = bulkDemand.totalQuantity;
  const assignments = [];

  const quotas = await FarmerQuota.find({
    product: bulkDemand.product._id,
    isActive: true,
  }).populate('farmer');

  const sortedQuotas = quotas.sort((a, b) => {
    const aMatch = a.areaPreference === bulkDemand.area ? 1 : 0;
    const bMatch = b.areaPreference === bulkDemand.area ? 1 : 0;
    return bMatch - aMatch;
  });

  const startOfDay = new Date(bulkDemand.deliveryDate);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(bulkDemand.deliveryDate);
  endOfDay.setHours(23, 59, 59, 999);

  for (const quota of sortedQuotas) {
    if (remainingQty <= 0) break;

    const farmer = quota.farmer;
    if (!farmer || !farmer.isActive || farmer.role !== 'farmer') continue;

    const assignedProducts = farmer.assignedProducts?.map((p) => p.toString()) || [];
    const hasProduct =
      assignedProducts.length === 0 ||
      assignedProducts.includes(bulkDemand.product._id.toString());
    if (!hasProduct) continue;

    const availability = await FarmerAvailability.findOne({
      farmer: farmer._id,
      product: bulkDemand.product._id,
      date: { $gte: startOfDay, $lte: endOfDay },
    });

    const availQty = availability?.availableQuantity || quota.maxDailyQuantity;
    const assignQty = Math.min(remainingQty, quota.maxDailyQuantity, availQty);

    if (assignQty > 0) {
      assignments.push({
        farmer: farmer._id,
        quantity: assignQty,
        status: 'Assigned',
      });
      remainingQty -= assignQty;
    }
  }

  if (assignments.length === 0) {
    const farmers = await User.find({
      role: 'farmer',
      isActive: true,
      $or: [
        { assignedProducts: bulkDemand.product._id },
        { assignedProducts: { $size: 0 } },
        { assignedProducts: { $exists: false } },
      ],
    });

    for (const farmer of farmers) {
      if (remainingQty <= 0) break;
      const assignQty = Math.min(remainingQty, 50);
      assignments.push({
        farmer: farmer._id,
        quantity: assignQty,
        status: 'Assigned',
      });
      remainingQty -= assignQty;
    }
  }

  if (assignments.length === 0) {
    throw new Error('No available farmers to assign');
  }

  bulkDemand.assignedFarmers = assignments;
  bulkDemand.status = 'Assigned';
  await bulkDemand.save();

  await Order.updateMany(
    { _id: { $in: bulkDemand.relatedOrders } },
    { status: 'Assigned to Farmer' }
  );

  return bulkDemand;
};

export default assignFarmers;
