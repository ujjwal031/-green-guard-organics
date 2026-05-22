import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Package } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { customerLinks } from '../../utils/navLinks';
import { useAuth } from '../../context/AuthContext';

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my-orders').then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  const statusCounts = orders.reduce((acc, o) => {
    acc[o.status] = (acc[o.status] || 0) + 1;
    return acc;
  }, {});

  return (
    <DashboardLayout links={customerLinks} title="Customer Dashboard">
      <div className="card bg-gradient-to-r from-organic-600 to-organic-700 text-white mb-8">
        <h2 className="text-2xl font-display font-bold">Welcome, {user?.name}!</h2>
        <p className="text-organic-100 mt-1">Order farm-fresh produce delivered to your door.</p>
        <Link to="/customer/products" className="inline-flex items-center gap-2 mt-4 bg-white text-organic-700 px-4 py-2 rounded-xl font-medium hover:bg-organic-50 transition">
          <ShoppingBag className="w-4 h-4" /> Browse Products
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        {['Pending', 'Out for Delivery', 'Delivered'].map((s) => (
          <div key={s} className="card text-center">
            <p className="text-2xl font-bold text-organic-700">{statusCounts[s] || 0}</p>
            <p className="text-sm text-gray-500">{s}</p>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2"><Package className="w-5 h-5" /> Recent Orders</h3>
          <Link to="/customer/orders" className="text-organic-600 text-sm font-medium">View all</Link>
        </div>
        {loading ? <LoadingSpinner /> : orders.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No orders yet</p>
        ) : (
          <div className="space-y-3">
            {orders.slice(0, 5).map((order) => (
              <div key={order._id} className="flex justify-between items-center p-3 bg-organic-50 rounded-xl">
                <div>
                  <p className="font-medium">₹{order.totalAmount}</p>
                  <p className="text-xs text-gray-500">{new Date(order.deliveryDate).toLocaleDateString()}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
