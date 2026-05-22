// Production DB may still have admin@greenguard.com until API redeploys — login supports both emails
export const demoAccounts = [
  { role: 'admin', label: 'Admin', email: 'admin@greencartorganics.com', password: 'admin123', color: 'bg-organic-700' },
  { role: 'customer', label: 'Customer', email: 'customer1@test.com', password: 'customer123', color: 'bg-organic-600' },
  { role: 'farmer', label: 'Farmer', email: 'farmer1@test.com', password: 'farmer123', color: 'bg-emerald-600' },
  { role: 'driver', label: 'Driver', email: 'driver1@test.com', password: 'driver123', color: 'bg-teal-600' },
];

export const dashboardPath = (role) => {
  if (role === 'customer') return '/customer/dashboard';
  return `/${role}/dashboard`;
};
