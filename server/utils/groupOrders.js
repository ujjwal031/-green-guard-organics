import Order from '../models/Order.js';
import BulkDemand from '../models/BulkDemand.js';

const groupOrders = async (deliveryDate) => {
  const startOfDay = new Date(deliveryDate);
  startOfDay.setHours(0, 0, 0, 0);
  const endOfDay = new Date(deliveryDate);
  endOfDay.setHours(23, 59, 59, 999);

  const pendingOrders = await Order.find({
    status: 'Pending',
    deliveryDate: { $gte: startOfDay, $lte: endOfDay },
  }).populate('items.product');

  if (pendingOrders.length === 0) {
    return { message: 'No pending orders to group', bulkDemands: [] };
  }

  const groups = {};

  for (const order of pendingOrders) {
    for (const item of order.items) {
      const productId = item.product._id.toString();
      const area = order.area;
      const dateKey = startOfDay.toISOString().split('T')[0];
      const key = `${productId}_${dateKey}_${area}`;

      if (!groups[key]) {
        groups[key] = {
          product: item.product._id,
          totalQuantity: 0,
          deliveryDate: startOfDay,
          area,
          relatedOrders: new Set(),
        };
      }
      groups[key].totalQuantity += item.quantity;
      groups[key].relatedOrders.add(order._id.toString());
    }
  }

  const createdBulkDemands = [];

  for (const key of Object.keys(groups)) {
    const group = groups[key];
    const orderIds = [...group.relatedOrders];

    const existing = await BulkDemand.findOne({
      product: group.product,
      deliveryDate: { $gte: startOfDay, $lte: endOfDay },
      area: group.area,
      status: { $in: ['Created', 'Assigned', 'Farmer Preparing', 'Ready for Pickup'] },
    });

    let bulkDemandRecord;

    if (existing) {
      existing.totalQuantity += group.totalQuantity;
      const mergedOrders = new Set([
        ...existing.relatedOrders.map((id) => id.toString()),
        ...orderIds,
      ]);
      existing.relatedOrders = [...mergedOrders];
      await existing.save();
      bulkDemandRecord = existing;
      createdBulkDemands.push(existing);
    } else {
      bulkDemandRecord = await BulkDemand.create({
        product: group.product,
        totalQuantity: group.totalQuantity,
        deliveryDate: group.deliveryDate,
        area: group.area,
        relatedOrders: orderIds,
        status: 'Created',
      });
      createdBulkDemands.push(bulkDemandRecord);
    }

    await Order.updateMany(
      { _id: { $in: orderIds } },
      { status: 'Grouped', bulkDemand: bulkDemandRecord._id }
    );
  }

  return {
    message: `Grouped ${pendingOrders.length} orders into ${createdBulkDemands.length} bulk demands`,
    bulkDemands: createdBulkDemands,
  };
};

export default groupOrders;
