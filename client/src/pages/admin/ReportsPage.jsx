import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

const COLORS = ['#22c55e', '#16a34a', '#15803d', '#4ade80', '#86efac'];

export default function ReportsPage() {
  const [demand, setDemand] = useState([]);
  const [supply, setSupply] = useState([]);
  const [delivery, setDelivery] = useState(null);
  const [areas, setAreas] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/reports/demand'),
      api.get('/reports/farmer-supply'),
      api.get('/reports/delivery-performance'),
      api.get('/reports/area-orders'),
      api.get('/reports/complaints'),
    ]).then(([d, s, del, a, c]) => {
      setDemand(d.data);
      setSupply(s.data);
      setDelivery(del.data);
      setAreas(a.data);
      setComplaints(c.data);
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <DashboardLayout links={adminLinks} title="Reports"><LoadingSpinner /></DashboardLayout>;

  return (
    <DashboardLayout links={adminLinks} title="Reports">
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold mb-4">Product-wise Demand</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={demand.slice(0, 8)}>
              <XAxis dataKey="productName" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalQuantity" fill="#22c55e" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Farmer Supply</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={supply}>
              <XAxis dataKey="farmerName" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="totalSupply" fill="#15803d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Area-wise Orders</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={areas}>
              <XAxis dataKey="_id" tick={{ fontSize: 10 }} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="orderCount" fill="#4ade80" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4">Delivery Performance</h3>
          {delivery && (
            <div className="space-y-2 text-center py-4">
              <p className="text-3xl font-bold text-organic-700">{delivery.successRate}%</p>
              <p className="text-sm text-gray-500">Success Rate</p>
              <div className="grid grid-cols-3 gap-4 mt-4 text-sm">
                <div><p className="font-bold">{delivery.delivered}</p><p className="text-gray-500">Delivered</p></div>
                <div><p className="font-bold">{delivery.cancelled}</p><p className="text-gray-500">Cancelled</p></div>
                <div><p className="font-bold">{delivery.completedTrips}</p><p className="text-gray-500">Trips</p></div>
              </div>
            </div>
          )}
        </div>
        <div className="card lg:col-span-2">
          <h3 className="font-semibold mb-4">Complaint Summary</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={complaints.map((c) => ({ name: c._id, value: c.count }))} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                {complaints.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </DashboardLayout>
  );
}
