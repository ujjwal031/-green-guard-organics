import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import EmptyState from '../../components/EmptyState';
import { customerLinks } from '../../utils/navLinks';
import { useCartStore } from '../../store/cartStore';

const areas = ['Andheri West', 'Bandra', 'Powai', 'Juhu', 'Central'];

export default function CartPage() {
  const { items, updateQuantity, removeItem, deliveryDate, deliveryAddress, city, area, setDelivery, getTotal } = useCartStore();

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const minDate = tomorrow.toISOString().split('T')[0];

  return (
    <DashboardLayout links={customerLinks} title="Your Cart">
      {items.length === 0 ? (
        <EmptyState title="Cart is empty" message="Browse products to add items." />
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(({ product, quantity }) => (
              <div key={product._id} className="card flex gap-4 items-center">
                <img src={product.image} alt="" className="w-20 h-20 rounded-xl object-cover" />
                <div className="flex-1">
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-organic-700">₹{product.price}/{product.unit}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(product._id, quantity - 1)} className="p-1 rounded-lg hover:bg-organic-50"><Minus className="w-4 h-4" /></button>
                  <span className="w-8 text-center font-medium">{quantity}</span>
                  <button onClick={() => updateQuantity(product._id, quantity + 1)} className="p-1 rounded-lg hover:bg-organic-50"><Plus className="w-4 h-4" /></button>
                </div>
                <button onClick={() => removeItem(product._id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg"><Trash2 className="w-5 h-5" /></button>
              </div>
            ))}
          </div>
          <div className="card h-fit space-y-4">
            <h3 className="font-semibold">Delivery Details</h3>
            <input type="date" className="input-field" min={minDate} value={deliveryDate} onChange={(e) => setDelivery({ deliveryDate: e.target.value })} />
            <input className="input-field" placeholder="Delivery address" value={deliveryAddress} onChange={(e) => setDelivery({ deliveryAddress: e.target.value })} />
            <input className="input-field" placeholder="City" value={city} onChange={(e) => setDelivery({ city: e.target.value })} />
            <select className="input-field" value={area} onChange={(e) => setDelivery({ area: e.target.value })}>
              {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span className="text-organic-700">₹{getTotal()}</span>
            </div>
            <Link to="/customer/checkout" className="btn-primary w-full text-center block">Proceed to Checkout</Link>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
