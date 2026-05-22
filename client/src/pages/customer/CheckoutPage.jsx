import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CreditCard } from 'lucide-react';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import { customerLinks } from '../../utils/navLinks';
import { useCartStore } from '../../store/cartStore';

export default function CheckoutPage() {
  const { items, deliveryDate, deliveryAddress, city, area, getTotal, clearCart } = useCartStore();
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const placeOrder = async () => {
    if (!deliveryDate || !deliveryAddress) {
      toast.error('Please set delivery date and address in cart');
      return;
    }
    setLoading(true);
    try {
      await api.post('/orders', {
        items: items.map((i) => ({ product: i.product._id, quantity: i.quantity })),
        deliveryDate,
        deliveryAddress,
        city,
        area,
      });
      clearCart();
      toast.success('Payment successful! Order placed.');
      navigate('/customer/orders');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout links={customerLinks} title="Checkout">
      <div className="max-w-2xl mx-auto">
        <div className="card mb-6">
          <h3 className="font-semibold mb-4">Order Summary</h3>
          {items.map(({ product, quantity }) => (
            <div key={product._id} className="flex justify-between py-2 border-b border-organic-50 last:border-0">
              <span>{product.name} x {quantity}</span>
              <span>₹{product.price * quantity}</span>
            </div>
          ))}
          <div className="flex justify-between font-bold text-lg mt-4 pt-4 border-t">
            <span>Total</span>
            <span className="text-organic-700">₹{getTotal()}</span>
          </div>
        </div>
        <div className="card">
          <h3 className="font-semibold mb-4 flex items-center gap-2"><CreditCard className="w-5 h-5" /> Payment</h3>
          <div className="space-y-2 mb-4">
            {['card', 'upi', 'cod'].map((m) => (
              <label key={m} className="flex items-center gap-3 p-3 border rounded-xl cursor-pointer hover:bg-organic-50">
                <input type="radio" name="payment" value={m} checked={paymentMethod === m} onChange={() => setPaymentMethod(m)} />
                <span className="uppercase">{m}</span>
              </label>
            ))}
          </div>
          <p className="text-sm text-gray-500 mb-4">Dummy payment — no real charge.</p>
          <button onClick={placeOrder} disabled={loading || items.length === 0} className="btn-primary w-full">
            {loading ? 'Processing...' : 'Pay & Place Order'}
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
