import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

export default function FarmerManagement() {
  const [farmers, setFarmers] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quotaForm, setQuotaForm] = useState({ farmer: '', product: '', maxDailyQuantity: '', areaPreference: '' });

  const load = () => {
    Promise.all([api.get('/farmer'), api.get('/products'), api.get('/farmer/quota/all')])
      .then(([f, p]) => { setFarmers(f.data); setProducts(p.data); })
      .finally(() => setLoading(false));
  };
  useEffect(() => { load(); }, []);

  const updateFarmer = async (id, data) => {
    try {
      await api.put(`/farmer/${id}`, data);
      toast.success('Farmer updated');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const setQuota = async (e) => {
    e.preventDefault();
    try {
      await api.post('/farmer/quota', { ...quotaForm, maxDailyQuantity: Number(quotaForm.maxDailyQuantity) });
      toast.success('Quota set');
      setQuotaForm({ farmer: '', product: '', maxDailyQuantity: '', areaPreference: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Farmer Management">
      <form onSubmit={setQuota} className="card mb-6 grid sm:grid-cols-4 gap-4">
        <h3 className="sm:col-span-4 font-semibold">Set Farmer Quota</h3>
        <select className="input-field" value={quotaForm.farmer} onChange={(e) => setQuotaForm({ ...quotaForm, farmer: e.target.value })} required>
          <option value="">Farmer</option>
          {farmers.map((f) => <option key={f._id} value={f._id}>{f.name}</option>)}
        </select>
        <select className="input-field" value={quotaForm.product} onChange={(e) => setQuotaForm({ ...quotaForm, product: e.target.value })} required>
          <option value="">Product</option>
          {products.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
        </select>
        <input className="input-field" placeholder="Max daily qty" type="number" value={quotaForm.maxDailyQuantity} onChange={(e) => setQuotaForm({ ...quotaForm, maxDailyQuantity: e.target.value })} required />
        <input className="input-field" placeholder="Area preference" value={quotaForm.areaPreference} onChange={(e) => setQuotaForm({ ...quotaForm, areaPreference: e.target.value })} />
        <button type="submit" className="btn-primary sm:col-span-4">Set Quota</button>
      </form>
      {loading ? <LoadingSpinner /> : farmers.map((f) => (
        <div key={f._id} className="card mb-4">
          <div className="flex justify-between flex-wrap gap-4">
            <div>
              <p className="font-semibold">{f.name}</p>
              <p className="text-sm text-gray-500">{f.email} · {f.area} · Route: {f.assignedRoute || 'N/A'}</p>
              <p className="text-xs mt-1">Products: {f.assignedProducts?.map((p) => p.name).join(', ') || 'None'}</p>
            </div>
            <button onClick={() => updateFarmer(f._id, { isActive: !f.isActive })} className={`btn-secondary text-sm ${!f.isActive && 'bg-red-50 text-red-600'}`}>
              {f.isActive ? 'Deactivate' : 'Activate'}
            </button>
          </div>
        </div>
      ))}
    </DashboardLayout>
  );
}
