import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Leaf, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { demoAccounts, dashboardPath } from '../../utils/demoAccounts';

export default function RegisterPage() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    phone: '',
    role: searchParams.get('role') || 'customer',
    address: '',
    city: 'Mumbai',
    area: 'Andheri West',
  });
  const [loading, setLoading] = useState(false);
  const { register, login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      toast.error('Name, email and password are required');
      return;
    }
    setLoading(true);
    try {
      const user = await register(form);
      toast.success('Account created!');
      navigate(dashboardPath(user.role));
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.code === 'ERR_NETWORK' ? 'Cannot reach server. Start backend: cd server && npm run dev' : 'Registration failed');
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (account) => {
    setLoading(true);
    try {
      const user = await login(account.email, account.password);
      toast.success(`Logged in as ${account.label}`);
      navigate(dashboardPath(user.role));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Quick login failed — is the server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-organic-50">
      <Navbar />
      <div className="max-w-lg mx-auto px-4 py-12">
        <div className="card">
          <div className="text-center mb-6">
            <Leaf className="w-12 h-12 text-organic-600 mx-auto" />
            <h1 className="font-display text-2xl font-bold mt-4">Create Account</h1>
          </div>

          <div className="mb-6 p-4 bg-organic-50 rounded-xl border border-organic-100">
            <p className="text-xs font-semibold text-organic-800 uppercase tracking-wide mb-3 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> Skip register — free demo login
            </p>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  disabled={loading}
                  onClick={() => quickLogin(acc)}
                  className={`${acc.color} text-white text-sm font-medium py-2.5 rounded-xl hover:opacity-90 transition disabled:opacity-50`}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <select name="role" className="input-field" value={form.role} onChange={handleChange}>
              <option value="customer">Customer</option>
              <option value="farmer">Farmer</option>
              <option value="driver">Driver</option>
            </select>
            <input name="name" placeholder="Full Name" className="input-field" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" className="input-field" value={form.email} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password (min 6 chars)" className="input-field" value={form.password} onChange={handleChange} required minLength={6} />
            <input name="phone" placeholder="Phone" className="input-field" value={form.phone} onChange={handleChange} />
            <input name="address" placeholder="Address" className="input-field" value={form.address} onChange={handleChange} />
            <input name="city" placeholder="City" className="input-field" value={form.city} onChange={handleChange} />
            <input name="area" placeholder="Area / Zone" className="input-field" value={form.area} onChange={handleChange} />
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Creating...' : 'Register'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-4">
            Have an account? <Link to="/login" className="text-organic-600 font-medium">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
