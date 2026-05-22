import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { customerLinks } from '../../utils/navLinks';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ order: '', message: '' });

  const load = () => {
    Promise.all([api.get('/complaints/my'), api.get('/orders/my-orders')])
      .then(([c, o]) => { setComplaints(c.data); setOrders(o.data); })
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/complaints', form);
      toast.success('Complaint submitted');
      setForm({ order: '', message: '' });
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={customerLinks} title="Complaints & Feedback">
      <div className="grid lg:grid-cols-2 gap-8">
        <form onSubmit={submit} className="card space-y-4">
          <h3 className="font-semibold">Raise a Complaint</h3>
          <select className="input-field" value={form.order} onChange={(e) => setForm({ ...form, order: e.target.value })} required>
            <option value="">Select order</option>
            {orders.map((o) => (
              <option key={o._id} value={o._id}>#{o._id.slice(-6)} — ₹{o.totalAmount}</option>
            ))}
          </select>
          <textarea className="input-field min-h-[120px]" placeholder="Describe your issue..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required />
          <button type="submit" className="btn-primary">Submit</button>
        </form>
        <div className="card">
          <h3 className="font-semibold mb-4">Your Complaints</h3>
          {loading ? <LoadingSpinner /> : complaints.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No complaints yet</p>
          ) : (
            <div className="space-y-4">
              {complaints.map((c) => (
                <div key={c._id} className="p-4 bg-organic-50 rounded-xl">
                  <div className="flex justify-between"><StatusBadge status={c.status} /></div>
                  <p className="mt-2 text-sm">{c.message}</p>
                  {c.adminResponse && <p className="mt-2 text-sm text-organic-700 bg-white p-2 rounded-lg">Admin: {c.adminResponse}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
