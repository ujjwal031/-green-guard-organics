import { Menu } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout({ links, children, title }) {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="min-h-screen bg-organic-50">
      <Sidebar links={links} />
      <div className="lg:ml-64">
        <header className="bg-white border-b border-organic-100 px-4 sm:px-8 py-4 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button className="lg:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              <Menu />
            </button>
            <h1 className="text-xl font-semibold text-organic-900">{title}</h1>
          </div>
          <div className="text-sm text-gray-600">
            Welcome, <span className="font-medium text-organic-800">{user?.name}</span>
          </div>
        </header>
        {mobileOpen && (
          <div className="lg:hidden bg-white border-b p-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-2 rounded-lg ${
                  location.pathname === link.path ? 'bg-organic-100' : ''
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
