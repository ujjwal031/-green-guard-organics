import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Leaf, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Navbar from '../../components/Navbar';
import { demoAccounts, dashboardPath } from '../../utils/demoAccounts';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const doLogin = async (loginEmail, loginPassword) => {
    setLoading(true);
    try {
      const user = await login(loginEmail, loginPassword);
      toast.success(`Welcome, ${user.name}!`);
      navigate(dashboardPath(user.role));
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.code === 'ERR_NETWORK' ? 'Cannot reach server. Start backend: cd server && npm run dev' : 'Login failed');
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    doLogin(email, password);
  };

  const quickLogin = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    doLogin(account.email, account.password);
  };

  return (
    <div className="min-h-screen bg-organic-50">
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-16">
        <div className="card">
          <div className="text-center mb-6">
            <Leaf className="w-12 h-12 text-organic-600 mx-auto" />
            <h1 className="font-display text-2xl font-bold mt-4">Sign In</h1>
            <p className="text-sm text-gray-500 mt-1">Use quick login — no signup needed</p>
          </div>

          <div className="mb-6 p-4 bg-organic-50 rounded-xl border border-organic-100">
            <p className="text-xs font-semibold text-organic-800 uppercase tracking-wide mb-3 flex items-center gap-1">
              <Zap className="w-3.5 h-3.5" /> Free quick login
            </p>
            <div className="grid grid-cols-2 gap-2">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  disabled={loading}
                  onClick={() => quickLogin(acc)}
                  className={`${acc.color} text-white text-sm font-medium py-2.5 px-3 rounded-xl hover:opacity-90 transition disabled:opacity-50`}
                >
                  {acc.label}
                </button>
              ))}
            </div>
          </div>

          <div className="relative mb-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-2 text-gray-400">or email login</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                className="input-field mt-1"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@greencartorganics.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                className="input-field mt-1"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="admin123"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full">
              {loading ? 'Signing in...' : 'Login'}
            </button>
          </form>
          <p className="text-center text-sm text-gray-500 mt-6">
            New user? <Link to="/register" className="text-organic-600 font-medium">Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
