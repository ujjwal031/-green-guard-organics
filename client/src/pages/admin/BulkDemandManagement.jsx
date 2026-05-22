import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { adminLinks } from '../../utils/navLinks';

export default function BulkDemandManagement() {
  const [demands, setDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);

  const load = () => api.get('/bulk-demands').then((res) => setDemands(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const generate = async () => {
    try {
      const { data } = await api.post('/bulk-demands/generate', { deliveryDate: date });
      toast.success(data.message);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const assignFarmers = async (id) => {
    try {
      await api.post(`/bulk-demands/${id}/assign-farmers`);
      toast.success('Farmers assigned');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const updateStatus = async (id, status) => {
    await api.put(`/bulk-demands/${id}/status`, { status });
    toast.success('Status updated');
    load();
  };

  return (
    <DashboardLayout links={adminLinks} title="Bulk Demand Management">
      <div className="card mb-6 flex flex-wrap gap-4 items-end">
        <div>
          <label className="text-sm font-medium">Delivery date to group</label>
          <input type="date" className="input-field mt-1" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <button onClick={generate} className="btn-primary">Generate Bulk Demands</button>
      </div>
      {loading ? <LoadingSpinner /> : demands.map((d) => (
        <div key={d._id} className="card mb-4">
          <div className="flex flex-wrap justify-between gap-4">
            <div>
              <p className="font-semibold text-lg">{d.product?.name}</p>
              <p className="text-organic-700 font-bold">{d.totalQuantity} {d.product?.unit}</p>
              <p className="text-sm text-gray-500">{d.area} · {new Date(d.deliveryDate).toLocaleDateString()} · {d.relatedOrders?.length} orders</p>
              {d.assignedFarmers?.length > 0 && (
                <p className="text-xs mt-2">Farmers: {d.assignedFarmers.map((af) => `${af.farmer?.name} (${af.quantity})`).join(', ')}</p>
              )}
            </div>
            <StatusBadge status={d.status} />
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {d.status === 'Created' && <button onClick={() => assignFarmers(d._id)} className="btn-primary text-sm">Assign Farmers</button>}
            <select className="input-field w-auto text-sm" value={d.status} onChange={(e) => updateStatus(d._id, e.target.value)}>
              {['Created', 'Assigned', 'Farmer Preparing', 'Ready for Pickup', 'Picked Up', 'At Distribution Center', 'Split for Delivery'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      ))}
    </DashboardLayout>
  );
}
