import {
  LayoutDashboard,
  ShoppingBag,
  ShoppingCart,
  Package,
  MessageSquare,
  Truck,
  Users,
  BarChart3,
  ClipboardList,
  MapPin,
  Warehouse,
  Leaf,
} from 'lucide-react';

export const customerLinks = [
  { path: '/customer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/customer/products', label: 'Products', icon: ShoppingBag },
  { path: '/customer/cart', label: 'Cart', icon: ShoppingCart },
  { path: '/customer/orders', label: 'My Orders', icon: Package },
  { path: '/customer/complaints', label: 'Complaints', icon: MessageSquare },
];

export const farmerLinks = [
  { path: '/farmer/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/farmer/bulk-orders', label: 'Bulk Orders', icon: ClipboardList },
  { path: '/farmer/availability', label: 'Availability', icon: Leaf },
  { path: '/farmer/pickup', label: 'Pickup Confirm', icon: Truck },
];

export const driverLinks = [
  { path: '/driver/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/driver/pickups', label: 'Pickup Routes', icon: MapPin },
  { path: '/driver/deliveries', label: 'Delivery Routes', icon: Truck },
];

export const adminLinks = [
  { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/products', label: 'Products', icon: ShoppingBag },
  { path: '/admin/farmers', label: 'Farmers', icon: Users },
  { path: '/admin/drivers', label: 'Drivers', icon: Truck },
  { path: '/admin/orders', label: 'Orders', icon: Package },
  { path: '/admin/bulk-demands', label: 'Bulk Demands', icon: ClipboardList },
  { path: '/admin/pickups', label: 'Pickups', icon: MapPin },
  { path: '/admin/distribution', label: 'Distribution', icon: Warehouse },
  { path: '/admin/complaints', label: 'Complaints', icon: MessageSquare },
  { path: '/admin/reports', label: 'Reports', icon: BarChart3 },
];
