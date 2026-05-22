import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

export default function PickupManagement() {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [farmers, setFarmers] = useState([]);
  const [bulkDemands, setBulkDemands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ driver: '', vehicleNumber: '', pickupDate: '', bulkDemandIds: [], farmIds: [] });

  const load = () => {
    Promise.all([
      api.get('/pickups'),
      api.get('/driver'),
      api.get('/farmer'),
      api.get('/bulk-demands', { params: { status: 'Ready for Pickup' } }),
    ]).then(([t, d, f, b]) => {
      setTrips(t.data);
      setDrivers(d.data);
      setFarmers(f.data);
      setBulkDemands(b.data);
    }).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const createTrip = async (e) => {
    e.preventDefault();
    try {
      const farms = form.farmIds.map((farmerId) => ({ farmer: farmerId, bulkDemands: form.bulkDemandIds }));
      await api.post('/pickups', {
        driver: form.driver,
        vehicleNumber: form.vehicleNumber,
        pickupDate: form.pickupDate,
        bulkDemandIds: form.bulkDemandIds,
        farms,
      });
      toast.success('Pickup trip created');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Pickup Management">
      <form onSubmit={createTrip} className="card mb-6 space-y-4">
        <h3 className="font-semibold">Create Pickup Trip</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <select className="input-field" value={form.driver} onChange={(e) => setForm({ ...form, driver: e.target.value })} required>
            <option value="">Driver</option>
            {drivers.map((d) => <option key={d._id} value={d._id}>{d.name}</option>)}
          </select>
          <input className="input-field" placeholder="Vehicle number" value={form.vehicleNumber} onChange={(e) => setForm({ ...form, vehicleNumber: e.target.value })} required />
          <input type="date" className="input-field" value={form.pickupDate} onChange={(e) => setForm({ ...form, pickupDate: e.target.value })} required />
        </div>
        <p className="text-sm font-medium">Select farms (multi):</p>
        <div className="flex flex-wrap gap-2">
          {farmers.map((f) => (
            <label key={f._id} className="flex items-center gap-2 px-3 py-1 bg-organic-50 rounded-lg text-sm">
              <input type="checkbox" checked={form.farmIds.includes(f._id)} onChange={(e) => {
                const ids = e.target.checked ? [...form.farmIds, f._id] : form.farmIds.filter((id) => id !== f._id);
                setForm({ ...form, farmIds: ids });
              }} />
              {f.name}
            </label>
          ))}
        </div>
        <p className="text-sm font-medium">Bulk demands:</p>
        <div className="flex flex-wrap gap-2">
          {bulkDemands.map((b) => (
            <label key={b._id} className="flex items-center gap-2 px-3 py-1 bg-organic-50 rounded-lg text-sm">
              <input type="checkbox" checked={form.bulkDemandIds.includes(b._id)} onChange={(e) => {
                const ids = e.target.checked ? [...form.bulkDemandIds, b._id] : form.bulkDemandIds.filter((id) => id !== b._id);
                setForm({ ...form, bulkDemandIds: ids });
              }} />
              {b.product?.name} ({b.totalQuantity})
            </label>
          ))}
        </div>
        <button type="submit" className="btn-primary">Create Trip</button>
      </form>
      {loading ? <LoadingSpinner /> : trips.map((t) => (
        <div key={t._id} className="card mb-4">
          <p className="font-semibold">{t.driver?.name} · {t.vehicleNumber} · {t.status}</p>
          <p className="text-sm text-gray-500">Farms: {t.farms?.map((f) => f.farmer?.name).join(', ')}</p>
        </div>
      ))}
    </DashboardLayout>
  );
}
