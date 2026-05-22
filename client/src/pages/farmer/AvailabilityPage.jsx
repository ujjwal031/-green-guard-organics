import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { farmerLinks } from '../../utils/navLinks';

export default function AvailabilityPage() {
  const [products, setProducts] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ product: '', availableQuantity: '', date: new Date().toISOString().split('T')[0] });

  useEffect(() => {
    Promise.all([api.get('/products'), api.get('/farmer/availability')])
      .then(([p, a]) => { setProducts(p.data); setAvailability(a.data); })
      .finally(() => setLoading(false));
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/farmer/availability', { ...form, availableQuantity: Number(form.availableQuantity) });
      toast.success('Availability updated');
      const { data } = await api.get('/farmer/availability');
      setAvailability(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={farmerLinks} title="Product Availability">
      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-semibold">Update Availability</h3>
          <select className="input-field" value={form.product} onChange={(e) => setForm({ ...form, product: e.target.value })} required>
            <option value="">Select product</option>
            {products.map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
          </select>
          <input type="number" className="input-field" placeholder="Available quantity" value={form.availableQuantity} onChange={(e) => setForm({ ...form, availableQuantity: e.target.value })} required />
          <input type="date" className="input-field" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <button type="submit" className="btn-primary">Save</button>
        </form>
        <div className="card">
          <h3 className="font-semibold mb-4">Current Availability</h3>
          {loading ? <LoadingSpinner /> : availability.map((a) => (
            <div key={a._id} className="flex justify-between p-3 bg-organic-50 rounded-xl mb-2">
              <span>{a.product?.name}</span>
              <span className="font-medium">{a.availableQuantity} {a.product?.unit}</span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
