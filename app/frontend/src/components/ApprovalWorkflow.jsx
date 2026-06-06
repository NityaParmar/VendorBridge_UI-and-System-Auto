import { CheckCircle, XCircle, Search, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';

export default function ApprovalWorkflow({ bids, onApprove, onReject }) {
    const [searchQuery, setSearchQuery] = useState('');
    const pendingBids = bids.filter(b => b.status === 'pending');

    const filteredBids = useMemo(() => {
        return pendingBids.filter(b => 
            b.vendorName.toLowerCase().includes(searchQuery.toLowerCase()) || 
            b.rfqName.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [pendingBids, searchQuery]);

    // Avatar generator
    const getInitials = (name) => name.substring(0, 2).toUpperCase();
    const getAvatarColor = (name) => {
        const colors = ['bg-blue-500', 'bg-purple-500', 'bg-indigo-500', 'bg-pink-500', 'bg-rose-500', 'bg-amber-500'];
        const index = name.charCodeAt(0) % colors.length;
        return colors[index];
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight flex items-center gap-3">
                    Pending Approvals
                    {pendingBids.length > 0 && (
                        <span className="bg-orange-100 text-orange-600 text-sm font-bold px-3 py-1 rounded-full border border-orange-200">
                            {pendingBids.length}
                        </span>
                    )}
                </h2>
                
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                        type="text" 
                        placeholder="Search vendors or RFQs..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-72 shadow-sm transition-all"
                    />
                </div>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-5 font-semibold">Vendor</th>
                            <th className="p-5 font-semibold">Target RFQ</th>
                            <th className="p-5 font-semibold">Proposed Price</th>
                            <th className="p-5 font-semibold">Est. Delivery</th>
                            <th className="p-5 font-semibold text-right">Review Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                        <AnimatePresence>
                            {filteredBids.map((bid, i) => (
                                <motion.tr 
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, backgroundColor: '#f0fdf4' }}
                                    transition={{ duration: 0.2, delay: i * 0.05 }}
                                    key={bid.id} 
                                    className="hover:bg-blue-50/30 transition-colors group"
                                >
                                    <td className="p-5">
                                        <div className="flex items-center space-x-3">
                                            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${getAvatarColor(bid.vendorName)}`}>
                                                {getInitials(bid.vendorName)}
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{bid.vendorName}</p>
                                                <p className="text-xs text-gray-400 font-medium">{bid.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-5">
                                        <span className="inline-flex items-center px-2.5 py-1 rounded-md text-sm font-medium bg-blue-50 text-blue-700 border border-blue-100">
                                            {bid.rfqName}
                                        </span>
                                    </td>
                                    <td className="p-5">
                                        <span className="font-black text-gray-900 text-lg">${bid.price.toLocaleString()}</span>
                                    </td>
                                    <td className="p-5">
                                        <div className="flex items-center space-x-1.5 text-gray-600 font-medium">
                                            <Clock size={16} className="text-gray-400" />
                                            <span>{bid.deliveryTime}</span>
                                        </div>
                                    </td>
                                    <td className="p-5 flex justify-end space-x-3">
                                        <motion.button 
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => onReject(bid.id)}
                                            className="flex items-center space-x-1.5 bg-white border border-gray-200 hover:border-red-200 text-gray-600 hover:text-red-600 hover:bg-red-50 px-4 py-2 rounded-xl transition-all font-semibold shadow-sm hover:shadow"
                                        >
                                            <XCircle size={18} />
                                            <span>Reject</span>
                                        </motion.button>
                                        <motion.button 
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            onClick={() => onApprove(bid.id)}
                                            className="flex items-center space-x-1.5 bg-gray-900 hover:bg-black text-white px-5 py-2 rounded-xl transition-all font-semibold shadow-md shadow-gray-400"
                                        >
                                            <CheckCircle size={18} className="text-green-400" />
                                            <span>Approve</span>
                                        </motion.button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        {filteredBids.length === 0 && (
                            <tr>
                                <td colSpan="5" className="p-16 text-center text-gray-500">
                                    <motion.div 
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        className="flex flex-col items-center justify-center space-y-4"
                                    >
                                        <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mb-2">
                                            <CheckCircle size={40} className="text-green-400" />
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800">Inbox Zero</h3>
                                        <p className="text-gray-500 font-medium">All pending bids have been reviewed.</p>
                                    </motion.div>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
