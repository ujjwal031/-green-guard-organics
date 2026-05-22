import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { MapPin } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { driverLinks } from '../../utils/navLinks';

export default function PickupRoutePage() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => api.get('/driver/pickups').then((res) => setTrips(res.data)).finally(() => setLoading(false));
  useEffect(() => { load(); }, []);

  const complete = async (id) => {
    try {
      await api.put(`/driver/pickups/${id}/complete`);
      toast.success('Pickup completed');
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <DashboardLayout links={driverLinks} title="Pickup Routes">
      {loading ? <LoadingSpinner /> : trips.length === 0 ? (
        <EmptyState title="No pickup trips" message="Assigned farm pickups will appear here." />
      ) : (
        trips.map((trip) => (
          <div key={trip._id} className="card mb-4">
            <div className="flex justify-between items-start">
              <div>
                <p className="font-semibold">Vehicle: {trip.vehicleNumber}</p>
                <p className="text-sm text-gray-500">{new Date(trip.pickupDate).toLocaleDateString()} · {trip.status}</p>
              </div>
              {trip.status !== 'Completed' && (
                <button onClick={() => complete(trip._id)} className="btn-primary text-sm">Complete Pickup</button>
              )}
            </div>
            <div className="mt-4 space-y-3">
              {trip.farms?.map((farm, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-organic-50 rounded-xl">
                  <MapPin className="w-5 h-5 text-organic-600 mt-0.5" />
                  <div>
                    <p className="font-medium">{farm.farmer?.name}</p>
                    <p className="text-sm text-gray-500">{farm.farmer?.address} · {farm.farmer?.area}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </DashboardLayout>
  );
}
