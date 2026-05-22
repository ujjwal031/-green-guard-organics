import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

const empty = { name: '', category: 'vegetable', description: '', price: '', unit: 'kg', image: '', isAvailable: true };

export default function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const load = () => api.get('/products').then((res) => setProducts(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const data = { ...form, price: Number(form.price), isAvailable: form.isAvailable === true || form.isAvailable === 'true' };
    try {
      if (editId) {
        await api.put(`/products/${editId}`, data);
        toast.success('Product updated');
      } else {
        await api.post('/products', data);
        toast.success('Product created');
      }
      setForm(empty); setEditId(null); setShowForm(false); load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete product?')) return;
    await api.delete(`/products/${id}`);
    toast.success('Deleted');
    load();
  };

  return (
    <DashboardLayout links={adminLinks} title="Product Management">
      <button onClick={() => { setShowForm(true); setForm(empty); setEditId(null); }} className="btn-primary mb-6 flex items-center gap-2"><Plus className="w-4 h-4" /> Add Product</button>
      {showForm && (
        <form onSubmit={submit} className="card mb-6 grid sm:grid-cols-2 gap-4">
          <input className="input-field" placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="fruit">Fruit</option><option value="vegetable">Vegetable</option><option value="flower">Flower</option>
          </select>
          <input className="input-field" placeholder="Price" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required />
          <select className="input-field" value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })}>
            <option value="kg">kg</option><option value="bunch">bunch</option><option value="piece">piece</option>
          </select>
          <input className="input-field sm:col-span-2" placeholder="Image URL" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <textarea className="input-field sm:col-span-2" placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <div className="sm:col-span-2 flex gap-2">
            <button type="submit" className="btn-primary">{editId ? 'Update' : 'Create'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}
      {loading ? <LoadingSpinner /> : (
        <div className="grid gap-4">
          {products.map((p) => (
            <div key={p._id} className="card flex justify-between items-center">
              <div className="flex gap-4 items-center">
                <img src={p.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                <div>
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-sm text-gray-500 capitalize">{p.category} · ₹{p.price}/{p.unit}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => { setForm(p); setEditId(p._id); setShowForm(true); }} className="p-2 hover:bg-organic-50 rounded-lg"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => remove(p._id)} className="p-2 hover:bg-red-50 text-red-600 rounded-lg"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
