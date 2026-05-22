import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { adminLinks } from '../../utils/navLinks';

export default function DriverManagement() {
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/driver').then((res) => setDrivers(res.data)).finally(() => setLoading(false));
  }, []);

  const update = async (id, assignedRoute) => {
    try {
      await api.put(`/driver/${id}`, { assignedRoute });
      toast.success('Route updated');
      const { data } = await api.get('/driver');
      setDrivers(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={adminLinks} title="Driver Management">
      {loading ? <LoadingSpinner /> : drivers.map((d) => (
        <div key={d._id} className="card mb-4 flex flex-wrap justify-between items-center gap-4">
          <div>
            <p className="font-semibold">{d.name}</p>
            <p className="text-sm text-gray-500">{d.email} · {d.phone}</p>
          </div>
          <div className="flex gap-2 items-center">
            <input className="input-field w-40" defaultValue={d.assignedRoute} placeholder="Route" id={`route-${d._id}`} />
            <button onClick={() => update(d._id, document.getElementById(`route-${d._id}`).value)} className="btn-primary text-sm">Save Route</button>
          </div>
        </div>
      ))}
    </DashboardLayout>
  );
}
