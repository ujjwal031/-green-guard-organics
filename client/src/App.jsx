import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import RegisterPage from './pages/public/RegisterPage';

import CustomerDashboard from './pages/customer/CustomerDashboard';
import ProductListing from './pages/customer/ProductListing';
import CartPage from './pages/customer/CartPage';
import CheckoutPage from './pages/customer/CheckoutPage';
import MyOrders from './pages/customer/MyOrders';
import ComplaintsPage from './pages/customer/ComplaintsPage';

import FarmerDashboard from './pages/farmer/FarmerDashboard';
import BulkOrdersPage from './pages/farmer/BulkOrdersPage';
import AvailabilityPage from './pages/farmer/AvailabilityPage';
import PickupConfirmPage from './pages/farmer/PickupConfirmPage';

import DriverDashboard from './pages/driver/DriverDashboard';
import PickupRoutePage from './pages/driver/PickupRoutePage';
import DeliveryRoutePage from './pages/driver/DeliveryRoutePage';

import AdminDashboard from './pages/admin/AdminDashboard';
import ProductManagement from './pages/admin/ProductManagement';
import FarmerManagement from './pages/admin/FarmerManagement';
import DriverManagement from './pages/admin/DriverManagement';
import OrderManagement from './pages/admin/OrderManagement';
import BulkDemandManagement from './pages/admin/BulkDemandManagement';
import PickupManagement from './pages/admin/PickupManagement';
import DistributionManagement from './pages/admin/DistributionManagement';
import ComplaintManagement from './pages/admin/ComplaintManagement';
import ReportsPage from './pages/admin/ReportsPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route path="/customer/dashboard" element={<ProtectedRoute roles={['customer']}><CustomerDashboard /></ProtectedRoute>} />
      <Route path="/customer/products" element={<ProtectedRoute roles={['customer']}><ProductListing /></ProtectedRoute>} />
      <Route path="/customer/cart" element={<ProtectedRoute roles={['customer']}><CartPage /></ProtectedRoute>} />
      <Route path="/customer/checkout" element={<ProtectedRoute roles={['customer']}><CheckoutPage /></ProtectedRoute>} />
      <Route path="/customer/orders" element={<ProtectedRoute roles={['customer']}><MyOrders /></ProtectedRoute>} />
      <Route path="/customer/complaints" element={<ProtectedRoute roles={['customer']}><ComplaintsPage /></ProtectedRoute>} />

      <Route path="/farmer/dashboard" element={<ProtectedRoute roles={['farmer']}><FarmerDashboard /></ProtectedRoute>} />
      <Route path="/farmer/bulk-orders" element={<ProtectedRoute roles={['farmer']}><BulkOrdersPage /></ProtectedRoute>} />
      <Route path="/farmer/availability" element={<ProtectedRoute roles={['farmer']}><AvailabilityPage /></ProtectedRoute>} />
      <Route path="/farmer/pickup" element={<ProtectedRoute roles={['farmer']}><PickupConfirmPage /></ProtectedRoute>} />

      <Route path="/driver/dashboard" element={<ProtectedRoute roles={['driver']}><DriverDashboard /></ProtectedRoute>} />
      <Route path="/driver/pickups" element={<ProtectedRoute roles={['driver']}><PickupRoutePage /></ProtectedRoute>} />
      <Route path="/driver/deliveries" element={<ProtectedRoute roles={['driver']}><DeliveryRoutePage /></ProtectedRoute>} />

      <Route path="/admin/dashboard" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/products" element={<ProtectedRoute roles={['admin']}><ProductManagement /></ProtectedRoute>} />
      <Route path="/admin/farmers" element={<ProtectedRoute roles={['admin']}><FarmerManagement /></ProtectedRoute>} />
      <Route path="/admin/drivers" element={<ProtectedRoute roles={['admin']}><DriverManagement /></ProtectedRoute>} />
      <Route path="/admin/orders" element={<ProtectedRoute roles={['admin']}><OrderManagement /></ProtectedRoute>} />
      <Route path="/admin/bulk-demands" element={<ProtectedRoute roles={['admin']}><BulkDemandManagement /></ProtectedRoute>} />
      <Route path="/admin/pickups" element={<ProtectedRoute roles={['admin']}><PickupManagement /></ProtectedRoute>} />
      <Route path="/admin/distribution" element={<ProtectedRoute roles={['admin']}><DistributionManagement /></ProtectedRoute>} />
      <Route path="/admin/complaints" element={<ProtectedRoute roles={['admin']}><ComplaintManagement /></ProtectedRoute>} />
      <Route path="/admin/reports" element={<ProtectedRoute roles={['admin']}><ReportsPage /></ProtectedRoute>} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
