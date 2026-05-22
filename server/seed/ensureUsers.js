import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import User from '../models/User.js';
import Product from '../models/Product.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

const loadJson = (filename) => {
  const raw = readFileSync(join(__dirname, 'data', filename), 'utf-8');
  return JSON.parse(raw);
};

/** Create any seed users missing from DB (e.g. after rebrand on production) */
export const ensureSeedUsers = async () => {
  const usersData = loadJson('users.json');
  const products = await Product.find();
  let created = 0;

  for (const u of usersData) {
    const exists = await User.findOne({ email: u.email });
    if (exists) continue;

    const { assignedProductNames, ...userFields } = u;
    let assignedProducts = [];
    if (assignedProductNames?.length && products.length) {
      assignedProducts = products
        .filter((p) => assignedProductNames.includes(p.name))
        .map((p) => p._id);
    }

    await User.create({ ...userFields, assignedProducts });
    console.log(`Created missing user: ${u.email}`);
    created++;
  }

  if (created > 0) {
    console.log(`ensureSeedUsers: added ${created} user(s)`);
  }
  return created;
};
