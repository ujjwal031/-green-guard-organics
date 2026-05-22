import { useEffect, useState } from 'react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import { customerLinks } from '../../utils/navLinks';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders/my-orders').then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout links={customerLinks} title="My Orders">
      {loading ? <LoadingSpinner /> : orders.length === 0 ? (
        <EmptyState title="No orders" message="Your orders will appear here." />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order._id} className="card">
              <div className="flex flex-wrap justify-between items-start gap-4">
                <div>
                  <p className="font-semibold">Order #{order._id.slice(-6)}</p>
                  <p className="text-sm text-gray-500">Delivery: {new Date(order.deliveryDate).toLocaleDateString()} · {order.area}</p>
                </div>
                <StatusBadge status={order.status} />
              </div>
              <div className="mt-4 space-y-1">
                {order.items.map((item, i) => (
                  <p key={i} className="text-sm text-gray-600">
                    {item.product?.name} — {item.quantity} {item.product?.unit} @ ₹{item.price}
                  </p>
                ))}
              </div>
              <p className="mt-3 font-bold text-organic-700">Total: ₹{order.totalAmount}</p>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
