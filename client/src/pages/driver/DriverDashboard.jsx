import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import { driverLinks } from '../../utils/navLinks';

export default function DriverDashboard() {
  const [pickups, setPickups] = useState([]);
  const [deliveries, setDeliveries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/driver/pickups'), api.get('/driver/deliveries')])
      .then(([p, d]) => { setPickups(p.data); setDeliveries(d.data); })
      .finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout links={driverLinks} title="Driver Dashboard">
      <div className="grid sm:grid-cols-2 gap-6 mb-8">
        <div className="card">
          <p className="text-3xl font-bold text-organic-700">{pickups.filter((p) => p.status !== 'Completed').length}</p>
          <p className="text-gray-500">Active Pickups</p>
          <Link to="/driver/pickups" className="text-organic-600 text-sm mt-2 inline-block">View routes →</Link>
        </div>
        <div className="card">
          <p className="text-3xl font-bold text-blue-600">{deliveries.filter((d) => d.status !== 'Completed').length}</p>
          <p className="text-gray-500">Active Deliveries</p>
          <Link to="/driver/deliveries" className="text-organic-600 text-sm mt-2 inline-block">View routes →</Link>
        </div>
      </div>
      {loading && <LoadingSpinner />}
    </DashboardLayout>
  );
}
