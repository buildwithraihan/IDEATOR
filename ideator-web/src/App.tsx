import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Scanner from './pages/Scanner';
import Delegates from './pages/Delegates';
import DelegateDetails from './pages/DelegateDetails';
import ActivityLogs from './pages/ActivityLogs';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import Kits from './pages/Kits';
import Coupons from './pages/Coupons';
import Entry from './pages/Entry';

const isAuth = () => !!localStorage.getItem('token');

function Protected({ children }: { children: React.ReactNode }) {
  return isAuth() ? <>{children}</> : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Protected><Layout /></Protected>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="delegates" element={<Delegates />} />
          <Route path="delegates/:id" element={<DelegateDetails />} />
          <Route path="logs" element={<ActivityLogs />} />
          <Route path="profile" element={<Profile />} />
          <Route path="admin" element={<Admin />} />
          <Route path="kits" element={<Kits />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="entry" element={<Entry />} />
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
