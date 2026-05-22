import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { farmerLinks } from '../../utils/navLinks';

export default function PickupConfirmPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/farmer/assigned-bulk-orders').then((res) => setOrders(res.data)).finally(() => setLoading(false));

  useEffect(() => { load(); }, []);

  const markPrepared = async (id) => {
    try {
      await api.put(`/farmer/bulk-orders/${id}/prepared`);
      toast.success('Marked as preparing');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const markLoaded = async (id) => {
    try {
      await api.put(`/farmer/bulk-orders/${id}/loaded`);
      toast.success('Marked as loaded to vehicle');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={farmerLinks} title="Pickup Confirmation">
      {loading ? <LoadingSpinner /> : (
        <div className="space-y-4">
          {orders.map((o) => (
            <div key={o._id} className="card flex flex-wrap justify-between items-center gap-4">
              <div>
                <h3 className="font-semibold">{o.product?.name}</h3>
                <p className="text-sm text-gray-500">{o.myQuantity} {o.product?.unit} · Status: {o.myStatus}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => markPrepared(o._id)} className="btn-secondary text-sm">Mark Prepared</button>
                <button onClick={() => markLoaded(o._id)} className="btn-primary text-sm">Mark Loaded</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
