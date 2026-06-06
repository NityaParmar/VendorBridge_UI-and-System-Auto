import React, { useState, useEffect } from 'react';
import AuthLayout from './components/AuthLayout';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ApprovalWorkflow from './components/ApprovalWorkflow';
import VendorManagement from './components/VendorManagement';
import RfqManagement from './components/RfqManagement';
import PoAndInvoice from './components/PoAndInvoice';
import QuotationComparison from './components/QuotationComparison';
import QuotationSubmission from './components/QuotationSubmission';
import ReportsAnalytics from './components/ReportsAnalytics';
import ActivityLogs from './components/ActivityLogs';
import VendorBids from './components/VendorBids';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [user, setUser] = useState(null);
  const [route, setRoute] = useState('dashboard');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('vb_token');
    const storedUser = localStorage.getItem('vb_user');
    if (token && storedUser) {
      try {
        const parsedUser = JSON.parse(storedUser);
        setUser({
            ...parsedUser,
            role: parsedUser.role.toLowerCase()
        });
      } catch (e) {
        localStorage.removeItem('vb_token');
        localStorage.removeItem('vb_user');
      }
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData) => {
    setUser({
        ...userData,
        role: userData.role.toLowerCase()
    });
  };

  const handleLogout = () => {
    localStorage.removeItem('vb_token');
    localStorage.removeItem('vb_user');
    setUser(null);
  };

  if (loading) {
      return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
              <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
      );
  }

  if (!user) {
    return <AuthLayout onLogin={handleLogin} />;
  }

  const userRole = user.role;

  return (
    <div className="flex min-h-screen bg-gray-50 text-slate-900 font-sans selection:bg-indigo-200">
      {/* We pass handleLogout so the sidebar can trigger it */}
      <Sidebar userRole={userRole} setRoute={setRoute} route={route} onLogout={handleLogout} />
      
      <main className="ml-64 flex-1 p-8">
        <AnimatePresence mode="wait">
            <motion.div key={route} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
                {route === 'dashboard' && <Dashboard />}
                
                {route === 'approvals' && userRole === 'admin' && <ApprovalWorkflow showToast={console.log} />}
                {route === 'vendors' && userRole === 'admin' && <VendorManagement />}
                {route === 'rfqs' && <RfqManagement />}
                
                {/* Restored Full Feature Routes */}
                {route === 'po_invoice' && <PoAndInvoice showToast={(msg) => alert(msg)} />}
                {route === 'compare_quotes' && userRole === 'admin' && <QuotationComparison />}
                {route === 'analytics' && userRole === 'admin' && <ReportsAnalytics />}
                {route === 'activity_logs' && userRole === 'admin' && <ActivityLogs />}
                
                {route === 'submit_quote' && userRole === 'vendor' && <QuotationSubmission />}
                {route === 'my_bids' && userRole === 'vendor' && <VendorBids />}
            </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}