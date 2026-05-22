import { Link, useLocation } from 'react-router-dom';
import { Leaf, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ links }) {
  const location = useLocation();
  const { user, logout } = useAuth();

  return (
    <aside className="w-64 bg-white border-r border-organic-100 min-h-screen hidden lg:flex flex-col fixed left-0 top-0 z-40">
      <div className="p-6 border-b border-organic-100">
        <Link to="/" className="flex items-center gap-2">
          <Leaf className="w-7 h-7 text-organic-600" />
          <span className="font-display font-bold text-organic-800">Green Guard</span>
        </Link>
        <p className="text-xs text-gray-500 mt-2 capitalize">{user?.role} Portal</p>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const active = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                active
                  ? 'bg-organic-100 text-organic-800 font-medium'
                  : 'text-gray-600 hover:bg-organic-50'
              }`}
            >
              <Icon className="w-5 h-5" />
              {link.label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-organic-100">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-xl transition"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </aside>
  );
}
