import { useEffect, useState } from 'react';
import { Users, Package, Truck, ShoppingCart, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/reports/dashboard').then((res) => setStats(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout links={adminLinks} title="Admin Dashboard"><LoadingSpinner /></DashboardLayout>;

  const cards = [
    { label: 'Customers', value: stats.totalCustomers, icon: Users, color: 'text-blue-600' },
    { label: 'Farmers', value: stats.totalFarmers, icon: Users, color: 'text-organic-600' },
    { label: 'Drivers', value: stats.totalDrivers, icon: Truck, color: 'text-purple-600' },
    { label: 'Products', value: stats.totalProducts, icon: Package, color: 'text-orange-600' },
    { label: "Today's Orders", value: stats.todaysOrders, icon: ShoppingCart, color: 'text-indigo-600' },
    { label: 'Pending Bulk', value: stats.pendingBulk, icon: Package, color: 'text-yellow-600' },
    { label: 'Complaints', value: stats.openComplaints, icon: AlertCircle, color: 'text-red-600' },
  ];

  return (
    <DashboardLayout links={adminLinks} title="Admin Dashboard">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((c) => (
          <div key={c.label} className="card flex items-center gap-4">
            <c.icon className={`w-10 h-10 ${c.color}`} />
            <div>
              <p className="text-2xl font-bold">{c.value}</p>
              <p className="text-sm text-gray-500">{c.label}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Revenue (7 days)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={stats.revenueChart}>
              <XAxis dataKey="date" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Product Demand</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={stats.demandChart}>
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="quantity" fill="#22c55e" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
