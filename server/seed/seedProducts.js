import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Product from '../models/Product.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

export const seedProducts = async () => {
  const count = await Product.countDocuments();
  if (count > 0) {
    console.log('Products already seeded');
    return await Product.find();
  }
  const products = JSON.parse(readFileSync(join(__dirname, 'data', 'products.json'), 'utf-8'));
  const created = await Product.insertMany(products);
  console.log(`Seeded ${created.length} products from products.json`);
  return created;
};
