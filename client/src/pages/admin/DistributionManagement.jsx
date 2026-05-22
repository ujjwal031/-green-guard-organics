import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

export default function DistributionManagement() {
  const [queue, setQueue] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tripForm, setTripForm] = useState({ driver: '', area: '', orderIds: [], deliveryDate: '' });

  const load = () => {
    Promise.all([api.get('/deliveries/distribution'), api.get('/driver')])
      .then(([q, d]) => { setQueue(q.data); setDrivers(d.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const split = async (bulkDemandId) => {
    try {
      await api.post('/deliveries/split', { bulkDemandId });
      toast.success('Split for delivery');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const createTrip = async (e) => {
    e.preventDefault();
    try {
      await api.post('/deliveries', tripForm);
      toast.success('Delivery trip created');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Distribution Center">
      <form onSubmit={createTrip} className="card mb-6 grid sm:grid-cols-2 gap-4">
        <h3 className="sm:col-span-2 font-semibold">Assign Delivery Route</h3>
        <select className="input-field" value={tripForm.driver} onChange={(e) => setTripForm({ ...tripForm, driver: e.target.value })} required>
          <option value="">Driver</option>
          {drivers.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
        </select>
        <input className="input-field" placeholder="Area" value={tripForm.area} onChange={(e) => setTripForm({ ...tripForm, area: e.target.value })} required />
        <input type="date" className="input-field" value={tripForm.deliveryDate} onChange={(e) => setTripForm({ ...tripForm, deliveryDate: e.target.value })} required />
        <button type="submit" className="btn-primary sm:col-span-2">Create Delivery Trip</button>
      </form>
      {loading ? <LoadingSpinner /> : queue.map((bd) => (
        <div key={bd._id} className="card mb-4">
          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <p className="font-semibold">{bd.product?.name} — {bd.totalQuantity} {bd.product?.unit}</p>
              <p className="text-sm text-gray-500">{bd.area} · {bd.status}</p>
            </div>
            <button onClick={() => split(bd._id)} className="btn-secondary text-sm">Split for Delivery</button>
          </div>
          <div className="mt-4 space-y-2">
            {bd.relatedOrders?.map((order) => (
              <label key={order._id} className="flex items-center gap-3 p-3 bg-organic-50 rounded-xl text-sm">
                <input type="checkbox" checked={tripForm.orderIds.includes(order._id)} onChange={(e) => {
                  const ids = e.target.checked
                    ? [...tripForm.orderIds, order._id]
                    : tripForm.orderIds.filter((id) => id !== order._id);
                  setTripForm({ ...tripForm, orderIds: ids, area: tripForm.area || bd.area });
                }} />
                <span>{order.customer?.name} — {order.customer?.address} · ₹{order.totalAmount}</span>
              </label>
            ))}
          </div>
        </div>
      ))}
    </DashboardLayout>
  );
}
