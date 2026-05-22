import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { farmerLinks } from '../../utils/navLinks';

export default function FarmerDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/farmer/assigned-bulk-orders').then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  const pending = orders.filter((o) => ['Assigned', 'Farmer Preparing'].includes(o.status) || o.myStatus === 'Assigned');

  return (
    <DashboardLayout links={farmerLinks} title="Farmer Dashboard">
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="card text-center"><p className="text-3xl font-bold text-organic-700">{orders.length}</p><p className="text-sm text-gray-500">Assigned Bulk Orders</p></div>
        <div className="card text-center"><p className="text-3xl font-bold text-orange-600">{pending.length}</p><p className="text-sm text-gray-500">Pending Preparation</p></div>
        <div className="card text-center"><p className="text-3xl font-bold text-blue-600">{orders.filter((o) => o.status === 'Ready for Pickup').length}</p><p className="text-sm text-gray-500">Ready for Pickup</p></div>
      </div>
      <div className="card">
        <div className="flex justify-between mb-4">
          <h3 className="font-semibold">Recent Bulk Orders</h3>
          <Link to="/farmer/bulk-orders" className="text-organic-600 text-sm">View all</Link>
        </div>
        {loading ? <LoadingSpinner /> : orders.slice(0, 5).map((o) => (
          <div key={o._id} className="flex justify-between p-3 bg-organic-50 rounded-xl mb-2">
            <div>
              <p className="font-medium">{o.product?.name}</p>
              <p className="text-sm text-gray-500">{o.myQuantity} {o.product?.unit} · {new Date(o.deliveryDate).toLocaleDateString()}</p>
            </div>
            <StatusBadge status={o.myStatus || o.status} />
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
