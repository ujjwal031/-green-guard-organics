import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import StatusBadge from '../../components/StatusBadge';
import { driverLinks } from '../../utils/navLinks';

export default function DeliveryRoutePage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failReason, setFailReason] = useState({});

  const load = () => api.get('/driver/deliveries').then((res) => setTrips(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const markDelivered = async (tripId, orderId) => {
    try {
      await api.put(`/driver/deliveries/${tripId}/delivered`, { orderId });
      toast.success('Delivered');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const markFailed = async (tripId, orderId) => {
    try {
      await api.put(`/driver/deliveries/${tripId}/failed`, { orderId, reason: failReason[orderId] || 'Customer unavailable' });
      toast.success('Marked as failed');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={driverLinks} title="Delivery Routes">
      {loading ? <LoadingSpinner /> : trips.length === 0 ? (
        <EmptyState title="No delivery trips" message="Assigned deliveries will appear here." />
      ) : (
        trips.map((trip) => (
          <div key={trip._id} className="card mb-6">
            <p className="font-semibold">Area: {trip.area} · {trip.status}</p>
            <div className="mt-4 space-y-4">
              {trip.orders?.map((order) => (
                <div key={order._id} className="p-4 bg-organic-50 rounded-xl">
                  <div className="flex justify-between">
                    <div>
                      <p className="font-medium">{order.customer?.name}</p>
                      <p className="text-sm text-gray-500">{order.deliveryAddress || order.customer?.address}</p>
                      <p className="text-sm">₹{order.totalAmount}</p>
                    </div>
                    <StatusBadge status={order.status} />
                  </div>
                  {order.status === 'Out for Delivery' && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      <button onClick={() => markDelivered(trip._id, order._id)} className="btn-primary text-sm">Delivered</button>
                      <input className="input-field text-sm flex-1 min-w-[150px]" placeholder="Fail reason" value={failReason[order._id] || ''} onChange={(e) => setFailReason({ ...failReason, [order._id]: e.target.value })} />
                      <button onClick={() => markFailed(trip._id, order._id)} className="btn-secondary text-sm text-red-600">Failed</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </DashboardLayout>
  );
}
