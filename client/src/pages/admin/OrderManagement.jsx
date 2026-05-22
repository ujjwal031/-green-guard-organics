import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { adminLinks } from '../../utils/navLinks';

const statuses = ['Pending', 'Grouped', 'Assigned to Farmer', 'Farmer Preparing', 'Picked Up', 'At Distribution Center', 'Out for Delivery', 'Delivered', 'Cancelled'];

export default function OrderManagement() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: '', area: '', date: '' });

  const load = () => {
    setLoading(true);
    const params = {};
    if (filters.status) params.status = filters.status;
    if (filters.area) params.area = filters.area;
    if (filters.date) params.date = filters.date;
    api.get('/orders', { params }).then((res) => setOrders(res.data)).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/orders/${id}/status`, { status });
      toast.success('Status updated');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Order Management">
      <div className="card mb-6 flex flex-wrap gap-4">
        <select className="input-field w-auto" value={filters.status} onChange={(e) => setFilters({ ...filters, status: e.target.value })}>
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
        <input className="input-field w-auto" placeholder="Area" value={filters.area} onChange={(e) => setFilters({ ...filters, area: e.target.value })} />
        <input type="date" className="input-field w-auto" value={filters.date} onChange={(e) => setFilters({ ...filters, date: e.target.value })} />
        <button onClick={load} className="btn-primary">Filter</button>
      </div>
      {loading ? <LoadingSpinner /> : orders.map((o) => (
        <div key={o._id} className="card mb-4">
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <p className="font-semibold">{o.customer?.name} · {o.area}</p>
              <p className="text-sm text-gray-500">₹{o.totalAmount} · {new Date(o.deliveryDate).toLocaleDateString()}</p>
            </div>
            <StatusBadge status={o.status} />
          </div>
          <select className="input-field mt-3 max-w-xs" value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)}>
            {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      ))}
    </DashboardLayout>
  );
}
