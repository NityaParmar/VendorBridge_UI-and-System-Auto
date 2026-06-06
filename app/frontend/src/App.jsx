import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import RfqManagement from './components/RfqManagement';
import ApprovalWorkflow from './components/ApprovalWorkflow';
import VendorManagement from './components/VendorManagement';
import QuotationSubmission from './components/QuotationSubmission';
import QuotationComparison from './components/QuotationComparison';
import PoAndInvoice from './components/PoAndInvoice';
import ActivityLogs from './components/ActivityLogs';
import ReportsAnalytics from './components/ReportsAnalytics';

import { auth } from './firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import AuthLayout from './components/AuthLayout';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [user, setUser] = useState(null); // { uid, email, role, name }
  const [authLoading, setAuthLoading] = useState(true);

  // --- FIREBASE AUTH LISTENER ---
  useState(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(prev => {
          let userRole = prev?.role || 'vendor';
          // Hardcode admin role for specific email across sessions
          if (currentUser.email === 'nityaparmar1707@gmail.com') {
              userRole = 'admin';
          }

          return {
            uid: currentUser.uid,
            email: currentUser.email,
            name: currentUser.displayName || (userRole === 'admin' ? 'Nitya Parmar' : 'Vendor User'),
            role: userRole 
          };
        });
      } else {
        setUser(null);
      }
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // --- GLOBAL STATE (MOCK DATA) ---
  const [vendors, setVendors] = useState([
    { id: 'V-001', name: 'Dell Technologies', category: 'Hardware', gst: '29ABCDE1234F1Z5', status: 'Verified', contact: { email: 'sales@dell.com', phone: '+1 800-456-3355', location: 'Texas, USA' } },
    { id: 'V-002', name: 'Steelcase', category: 'Furniture', gst: '27XYZDE5678F1Z5', status: 'Verified', contact: { email: 'b2b@steelcase.com', phone: '+1 888-783-3522', location: 'Michigan, USA' } },
    { id: 'V-003', name: 'TechCorp Solutions', category: 'Software', gst: '07ABHGY7890F1Z5', status: 'Pending Review', contact: { email: 'hello@techcorp.io', phone: '+44 20-7946-0958', location: 'London, UK' } },
  ]);

  const [rfqs, setRfqs] = useState([
    { id: 'RFQ-001', title: 'Dell PowerEdge Servers', description: 'Need 10x rack servers for new data center', deadline: '2026-06-15', status: 'Active' },
    { id: 'RFQ-002', title: 'Office Furniture', description: 'Ergonomic chairs and standing desks for HQ', deadline: '2026-06-20', status: 'Active' },
    { id: 'RFQ-003', title: 'Cloud Security Audit', description: 'Q3 compliance and penetration testing', deadline: '2026-06-10', status: 'Closed' }
  ]);

  const [bids, setBids] = useState([
    { id: 'BID-101', vendorName: 'Dell Technologies', price: 45000, deliveryTime: '2 weeks', rfqId: 'RFQ-001', rfqName: 'Dell PowerEdge Servers', status: 'pending', rating: 4.8 },
    { id: 'BID-102', vendorName: 'TechCorp Solutions', price: 42500, deliveryTime: '3 weeks', rfqId: 'RFQ-001', rfqName: 'Dell PowerEdge Servers', status: 'pending', rating: 3.9 },
    { id: 'BID-103', vendorName: 'Herman Miller', price: 12000, deliveryTime: '4 weeks', rfqId: 'RFQ-002', rfqName: 'Office Furniture', status: 'pending', rating: 4.9 },
    { id: 'BID-104', vendorName: 'Steelcase', price: 15000, deliveryTime: '1 week', rfqId: 'RFQ-002', rfqName: 'Office Furniture', status: 'approved', rating: 4.5 }
  ]);

  const [purchaseOrders, setPurchaseOrders] = useState([
    { id: 'PO-4091', vendorName: 'Steelcase', total: 15000, date: '2026-06-01' },
    { id: 'PO-4092', vendorName: 'Dell Technologies', total: 125000, date: '2026-06-02' },
    { id: 'PO-4093', vendorName: 'TechCorp Solutions', total: 42500, date: '2026-06-06' }
  ]);

  const [invoices, setInvoices] = useState([
    { id: 'INV-9001', poId: 'PO-4091', vendorName: 'Steelcase', amount: 15000, tax: 1500, total: 16500, status: 'Paid', date: '2026-06-03' },
    { id: 'INV-9002', poId: 'PO-4092', vendorName: 'Dell Technologies', amount: 125000, tax: 12500, total: 137500, status: 'Pending', date: '2026-06-05' },
  ]);

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, type: 'success', message: 'Auto-generated PO #4092 for Dell Technologies.', time: '2 days ago' },
    { id: 2, type: 'info', message: 'Emailed PDF Invoice to vendor@apex.com.', time: '3 days ago' },
    { id: 3, type: 'warning', message: 'New bid submitted by TechCorp for RFQ-001.', time: '4 days ago' }
  ]);

  const [toast, setToast] = useState(null);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3000);
  };

  // --- HANDLERS ---
  const addVendor = (newVendor) => {
    // Logic for new vendor
  };

  const addRfq = (newRfq) => {
    const id = `RFQ-00${rfqs.length + 1}`;
    setRfqs([{ id, ...newRfq, status: 'Active' }, ...rfqs]);
    setRecentActivity([{ id: Date.now(), type: 'info', message: `Created new RFQ: ${newRfq.title}.`, time: 'Just now' }, ...recentActivity]);
    showToast(`RFQ "${newRfq.title}" published.`);
  };

  const approveBid = (bidId) => {
    let approvedBid = null;
    setBids(bids.map(bid => {
      if (bid.id === bidId) {
        approvedBid = bid;
        return { ...bid, status: 'approved' };
      }
      return bid;
    }));

    if (approvedBid) {
      const newPoId = `PO-${Math.floor(Math.random() * 1000) + 5000}`;
      setPurchaseOrders([{
        id: newPoId, vendorName: approvedBid.vendorName, total: approvedBid.price, date: new Date().toISOString().split('T')[0]
      }, ...purchaseOrders]);
      setRecentActivity([{ id: Date.now(), type: 'success', message: `Approved bid from ${approvedBid.vendorName} and generated ${newPoId}.`, time: 'Just now' }, ...recentActivity]);
      showToast(`Bid approved. ${newPoId} generated.`);
    }
  };

  const rejectBid = (bidId) => {
    let rejectedBid = null;
    setBids(bids.map(bid => {
      if (bid.id === bidId) {
        rejectedBid = bid;
        return { ...bid, status: 'rejected' };
      }
      return bid;
    }));
    if (rejectedBid) {
      setRecentActivity([{ id: Date.now(), type: 'warning', message: `Rejected bid from ${rejectedBid.vendorName}.`, time: 'Just now' }, ...recentActivity]);
      showToast(`Bid rejected.`);
    }
  };

  const handleLogout = async () => {
    try {
        await signOut(auth);
        setUser(null);
    } catch (error) {
        console.error("Error signing out:", error);
    }
  };

  if (authLoading) {
    return <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  if (!user) {
    return <AuthLayout onLogin={setUser} />;
  }

  return (
    <div className="flex min-h-screen bg-gray-50 relative font-sans text-gray-900">
      <Sidebar setActiveTab={setActiveTab} activeTab={activeTab} userRole={user.role} onLogout={handleLogout} />

      <div className="ml-64 flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait">
            <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
            >
                {activeTab === 'dashboard' && <Dashboard rfqs={rfqs} bids={bids} purchaseOrders={purchaseOrders} recentActivity={recentActivity} />}
                {activeTab === 'vendors' && <VendorManagement vendors={vendors} onAddVendor={addVendor} />}
                {activeTab === 'rfqs' && <RfqManagement rfqs={rfqs} onAddRfq={addRfq} />}
                {activeTab === 'submit_quote' && <QuotationSubmission />}
                {activeTab === 'compare_quotes' && <QuotationComparison bids={bids} />}
                {activeTab === 'approvals' && <ApprovalWorkflow bids={bids} onApprove={approveBid} onReject={rejectBid} />}
                {activeTab === 'po_invoice' && <PoAndInvoice purchaseOrders={purchaseOrders} invoices={invoices} setInvoices={setInvoices} showToast={showToast} />}
                {activeTab === 'activity_logs' && <ActivityLogs logs={recentActivity} />}
                {activeTab === 'analytics' && <ReportsAnalytics />}
            </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {toast && (
            <motion.div 
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="fixed bottom-6 right-6 bg-gray-900 text-white px-6 py-4 rounded-xl shadow-2xl flex items-center gap-4 z-50 border border-gray-700"
            >
                <div className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.6)]"></div>
                <span className="font-medium tracking-wide">{toast}</span>
            </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;