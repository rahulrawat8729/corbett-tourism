
import { Routes, Route } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import AdminLayout from './layouts/admin/AdminLayout'
import ProtectedRoute from './components/ProtectedRoute'

import Home from './pages/Home'
import Resorts from './pages/Resorts'
import Safaris from './pages/Safaris'
import Packages from './pages/Packages'
import Contact from './pages/Contact'

import AdminLogin from './pages/admin/AdminLogin'
import Dashboard from './pages/admin/Dashboard'
import Enquiries from './pages/admin/Enquiries'
import AdminResorts from './pages/admin/Resorts'
import AdminSafaris from './pages/admin/Safaris'
import AdminPackages from './pages/admin/Packages'

function App() {
  return (
    <Routes>
      {/* Public Pages */}
      <Route path="/" element={<MainLayout><Home /></MainLayout>} />
      <Route path="/resorts" element={<MainLayout><Resorts /></MainLayout>} />
      <Route path="/safaris" element={<MainLayout><Safaris /></MainLayout>} />
      <Route path="/packages" element={<MainLayout><Packages /></MainLayout>} />
      <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Pages */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="resorts" element={<AdminResorts />} />
          <Route path="safaris" element={<AdminSafaris />} />
          <Route path="packages" element={<AdminPackages />} />
          <Route path="enquiries" element={<Enquiries />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
