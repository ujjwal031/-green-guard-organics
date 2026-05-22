import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';
import { adminLinks } from '../../utils/navLinks';

export default function ComplaintManagement() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [responses, setResponses] = useState({});

  useEffect(() => {
    api.get('/complaints').then((res) => setComplaints(res.data)).finally(() => setLoading(false));
  }, []);

  const update = async (id, status) => {
    try {
      await api.put(`/complaints/${id}`, { status, adminResponse: responses[id] || '' });
      toast.success('Updated');
      const { data } = await api.get('/complaints');
      setComplaints(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Complaint Management">
      {loading ? <LoadingSpinner /> : complaints.map((c) => (
        <div key={c._id} className="card mb-4">
          <div className="flex justify-between">
            <p className="font-semibold">{c.customer?.name}</p>
            <StatusBadge status={c.status} />
          </div>
          <p className="text-sm mt-2">{c.message}</p>
          <textarea className="input-field mt-3" placeholder="Admin response" value={responses[c._id] || c.adminResponse || ''} onChange={(e) => setResponses({ ...responses, [c._id]: e.target.value })} />
          <div className="flex gap-2 mt-2">
            <button onClick={() => update(c._id, 'In Progress')} className="btn-secondary text-sm">In Progress</button>
            <button onClick={() => update(c._id, 'Resolved')} className="btn-primary text-sm">Resolve</button>
          </div>
        </div>
      ))}
    </DashboardLayout>
  );
}
