import { Link } from 'react-router-dom';
import { Leaf, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const dashPath = user
    ? `/${user.role === 'customer' ? 'customer' : user.role}/dashboard`
    : '/login';

  return (
    <nav className="bg-white/90 backdrop-blur-md border-b border-organic-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="w-8 h-8 text-organic-600" />
            <span className="font-display text-xl font-bold text-organic-800">Green Guard</span>
          </Link>
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-600 hover:text-organic-700">Home</Link>
            {user ? (
              <>
                <Link to={dashPath} className="text-gray-600 hover:text-organic-700">Dashboard</Link>
                <button onClick={logout} className="btn-secondary text-sm">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-organic-700">Login</Link>
                <Link to="/register" className="btn-primary text-sm">Register</Link>
              </>
            )}
          </div>
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden pb-4 flex flex-col gap-2">
            <Link to="/" onClick={() => setOpen(false)}>Home</Link>
            {user ? (
              <>
                <Link to={dashPath} onClick={() => setOpen(false)}>Dashboard</Link>
                <button onClick={() => { logout(); setOpen(false); }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
                <Link to="/register" onClick={() => setOpen(false)}>Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
