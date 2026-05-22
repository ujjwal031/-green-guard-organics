import { Link } from 'react-router-dom';
import Navbar from '../../components/Navbar';
import { Leaf, Truck, Users, Shield, ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <div>
      <Navbar />
      <section className="relative overflow-hidden bg-gradient-to-br from-organic-800 via-organic-700 to-organic-600 text-white">
        <div className="max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full text-sm mb-6">
              <Leaf className="w-4 h-4" /> Farm to City, Fresh & Organic
            </span>
            <h1 className="font-display text-4xl sm:text-6xl font-bold leading-tight">
              Green Guard Organics
            </h1>
            <p className="mt-6 text-organic-100 text-lg">
              Connecting village farmers with city customers through smart bulk logistics.
              Fresh fruits, vegetables & flowers — delivered sustainably.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="bg-white text-organic-800 px-6 py-3 rounded-xl font-semibold hover:bg-organic-50 transition inline-flex items-center gap-2">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/login" className="border border-white/40 px-6 py-3 rounded-xl hover:bg-white/10 transition">
                Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="font-display text-3xl font-bold text-center text-organic-900 mb-12">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {[
            { step: '1', title: 'Order', desc: 'Customers order fresh produce by area & delivery date' },
            { step: '2', title: 'Group', desc: 'Orders bulk-grouped by product, date & zone' },
            { step: '3', title: 'Farm', desc: 'Farmers prepare bulk — no customer details shared' },
            { step: '4', title: 'Deliver', desc: 'Drivers pickup from farms & deliver area-wise' },
          ].map((item) => (
            <div key={item.step} className="card text-center hover:shadow-card transition">
              <div className="w-12 h-12 bg-organic-100 text-organic-700 rounded-full flex items-center justify-center mx-auto font-bold text-lg">{item.step}</div>
              <h3 className="font-semibold mt-4 text-organic-800">{item.title}</h3>
              <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="font-display text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Privacy First', desc: 'Farmers never see customer details. Customers never see farmer info.' },
              { icon: Truck, title: 'Smart Logistics', desc: 'One truck collects from multiple farms. Area-wise city delivery.' },
              { icon: Users, title: 'Full Tracking', desc: 'Admin tracks entire flow from order to delivery.' },
            ].map((f) => (
              <div key={f.title} className="card hover:shadow-card transition">
                <f.icon className="w-10 h-10 text-organic-600 mb-4" />
                <h3 className="font-semibold text-lg">{f.title}</h3>
                <p className="text-gray-500 mt-2">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="font-display text-2xl font-bold mb-8">Join as</h2>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/register?role=customer" className="btn-primary">Customer</Link>
          <Link to="/register?role=farmer" className="btn-secondary">Farmer</Link>
          <Link to="/register?role=driver" className="btn-secondary">Driver</Link>
        </div>
      </section>

      <footer className="bg-organic-900 text-organic-200 py-8 text-center text-sm">
        © 2026 Green Guard Organics. Farm to City Freshness.
      </footer>
    </div>
  );
}
