import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import User from '../models/User.js';
import Product from '../models/Product.js';
import FarmerQuota from '../models/FarmerQuota.js';
import Order from '../models/Order.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const loadJson = (filename) => {
  const raw = readFileSync(join(__dirname, 'data', filename), 'utf-8');
  return JSON.parse(raw);
};

export const runSeedAll = async () => {
  const userCount = await User.countDocuments();
  if (userCount > 0) {
    console.log('Local seed: database already has data, skipping.');
    return { skipped: true };
  }

  console.log('Loading seed data from server/seed/data/*.json ...');

  const productData = loadJson('products.json');
  const products = await Product.insertMany(productData);
  console.log(`Seeded ${products.length} products from products.json`);

  const usersData = loadJson('users.json');
  const users = [];
  for (const u of usersData) {
    const { assignedProductNames, ...userFields } = u;
    let assignedProducts = [];
    if (assignedProductNames?.length) {
      assignedProducts = products
        .filter((p) => assignedProductNames.includes(p.name))
        .map((p) => p._id);
    }
    const user = await User.create({ ...userFields, assignedProducts });
    users.push(user);
    console.log(`Seeded user: ${user.email}`);
  }

  const quotasData = loadJson('quotas.json');
  for (const q of quotasData) {
    const farmer = users.find((u) => u.email === q.farmerEmail);
    const product = products.find((p) => p.name === q.productName);
    if (farmer && product) {
      await FarmerQuota.create({
        farmer: farmer._id,
        product: product._id,
        maxDailyQuantity: q.maxDailyQuantity,
        areaPreference: q.areaPreference,
        isActive: true,
      });
    }
  }
  console.log('Seeded quotas from quotas.json');

  const ordersData = loadJson('orders.json');
  for (const o of ordersData) {
    const customer = users.find((u) => u.email === o.customerEmail);
    const product = products.find((p) => p.name === o.productName);
    if (!customer || !product) continue;

    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + (o.daysFromNow || 1));
    deliveryDate.setHours(12, 0, 0, 0);

    await Order.create({
      customer: customer._id,
      items: [{ product: product._id, quantity: o.quantity, price: product.price }],
      totalAmount: product.price * o.quantity,
      deliveryDate,
      deliveryAddress: customer.address,
      city: customer.city,
      area: o.area || customer.area,
      status: 'Pending',
      paymentStatus: 'paid',
    });
  }
  console.log('Seeded orders from orders.json');

  console.log('\n--- Local seed complete ---');
  console.log('Admin: admin@greencartorganics.com / admin123');
  console.log('Customer: customer1@test.com / customer123');
  console.log('Farmer: farmer1@test.com / farmer123');
  console.log('Driver: driver1@test.com / driver123');

  return { skipped: false };
};
