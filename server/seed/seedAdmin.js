import User from '../models/User.js';

export const seedAdmin = async () => {
  const exists = await User.findOne({ email: 'admin@greencartorganics.com' });
  if (exists) return exists;

  const admin = await User.create({
    name: 'Admin User',
    email: 'admin@greencartorganics.com',
    password: 'admin123',
    phone: '9999999999',
    role: 'admin',
    city: 'Mumbai',
    area: 'Central',
    isActive: true,
  });
  console.log('Admin seeded:', admin.email);
  return admin;
};
