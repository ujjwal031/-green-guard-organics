import { useEffect, useState } from 'react';
import { Search, Plus } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../../api/axios';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import { customerLinks } from '../../utils/navLinks';
import { useCartStore } from '../../store/cartStore';

const categories = ['all', 'fruit', 'vegetable', 'flower'];

export default function ProductListing() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const params = {};
    if (category !== 'all') params.category = category;
    if (search) params.search = search;
    setLoading(true);
    api.get('/products', { params }).then((res) => setProducts(res.data)).finally(() => setLoading(false));
  }, [category, search]);

  return (
    <DashboardLayout links={customerLinks} title="Fresh Products">
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input className="input-field pl-10" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setCategory(c)} className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition ${category === c ? 'bg-organic-600 text-white' : 'bg-white border border-organic-200 text-gray-600 hover:bg-organic-50'}`}>
              {c === 'all' ? 'All' : c + 's'}
            </button>
          ))}
        </div>
      </div>

      {loading ? <LoadingSpinner /> : products.length === 0 ? (
        <EmptyState title="No products" message="Try a different category or search." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p._id} className="card group hover:shadow-card transition overflow-hidden p-0">
              <img src={p.image || 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400'} alt={p.name} className="w-full h-40 object-cover" />
              <div className="p-4">
                <span className="text-xs text-organic-600 capitalize bg-organic-50 px-2 py-0.5 rounded-full">{p.category}</span>
                <h3 className="font-semibold mt-2">{p.name}</h3>
                <p className="text-organic-700 font-bold mt-1">₹{p.price}/{p.unit}</p>
                <button
                  disabled={!p.isAvailable}
                  onClick={() => { addItem(p); toast.success('Added to cart'); }}
                  className="mt-3 w-full btn-primary text-sm flex items-center justify-center gap-1 disabled:opacity-50"
                >
                  <Plus className="w-4 h-4" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
