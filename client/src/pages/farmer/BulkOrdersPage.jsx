import { useEffect, useState } from 'react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import { farmerLinks } from '../../utils/navLinks';

export default function BulkOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/farmer/assigned-bulk-orders').then((res) => setOrders(res.data)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout links={farmerLinks} title="Bulk Orders">
      <p className="text-sm text-gray-500 mb-6">Bulk requirements only — no customer information is shown.</p>
      {loading ? <LoadingSpinner /> : orders.length === 0 ? (
        <EmptyState title="No bulk orders" message="Assigned bulk orders will appear here." />
      ) : (
        <div className="grid gap-4">
          {orders.map((o) => (
            <div key={o._id} className="card">
              <div className="flex flex-wrap justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg">{o.product?.name}</h3>
                  <p className="text-organic-700 font-bold mt-1">{o.myQuantity} {o.product?.unit}</p>
                  <p className="text-sm text-gray-500 mt-1">Delivery: {new Date(o.deliveryDate).toLocaleDateString()} · Area: {o.area}</p>
                </div>
                <StatusBadge status={o.myStatus || o.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
