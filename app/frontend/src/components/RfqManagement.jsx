import { useState, useMemo } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RfqManagement({ rfqs, onAddRfq }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newTitle, setNewTitle] = useState('');
    const [newDesc, setNewDesc] = useState('');
    const [newDeadline, setNewDeadline] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newTitle.trim() || !newDeadline.trim()) return;
        
        onAddRfq({
            title: newTitle,
            description: newDesc,
            deadline: newDeadline
        });
        
        setNewTitle('');
        setNewDesc('');
        setNewDeadline('');
        setIsModalOpen(false);
    };

    const filteredRfqs = useMemo(() => {
        return rfqs.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase()));
    }, [rfqs, searchQuery]);

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight">RFQ Management</h2>
                
                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder="Search RFQs..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64 shadow-sm transition-all"
                        />
                    </div>
                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl transition-colors font-medium shadow-sm hover:shadow-md"
                    >
                        <Plus size={20} />
                        <span>Create RFQ</span>
                    </motion.button>
                </div>
            </div>

            <div className="bg-white/90 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                            <th className="p-5 font-semibold">RFQ ID</th>
                            <th className="p-5 font-semibold">Title</th>
                            <th className="p-5 font-semibold">Deadline</th>
                            <th className="p-5 font-semibold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                        <AnimatePresence>
                            {filteredRfqs.map((rfq, i) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -10 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={rfq.id} 
                                    className="hover:bg-blue-50/50 transition-colors group"
                                >
                                    <td className="p-5 font-medium text-blue-600 group-hover:text-blue-700 transition-colors">{rfq.id}</td>
                                    <td className="p-5">
                                        <p className="font-bold text-gray-900">{rfq.title}</p>
                                        <p className="text-xs text-gray-500 mt-1 line-clamp-1">{rfq.description}</p>
                                    </td>
                                    <td className="p-5 font-medium text-gray-600">{rfq.deadline}</td>
                                    <td className="p-5">
                                        <span className={`px-3 py-1.5 rounded-full text-xs font-bold tracking-wide flex inline-flex items-center space-x-1.5
                                            ${rfq.status === 'Active' ? 'bg-blue-100 text-blue-700 border border-blue-200' : 'bg-gray-100 text-gray-600 border border-gray-200'}`}>
                                            {rfq.status === 'Active' && <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse"></span>}
                                            <span>{rfq.status}</span>
                                        </span>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        {filteredRfqs.length === 0 && (
                            <tr>
                                <td colSpan="4" className="p-12 text-center text-gray-500 font-medium">No RFQs found matching your criteria.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Create RFQ Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-gray-900/40 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.95, y: 20 }}
                            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-white/20"
                        >
                            <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
                                <h3 className="text-xl font-bold text-gray-900 tracking-tight">Create New RFQ</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-900 transition-colors bg-white hover:bg-gray-100 rounded-full p-1.5">
                                    <X size={20} />
                                </button>
                            </div>
                            <form onSubmit={handleSubmit} className="p-6 space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">RFQ Title</label>
                                    <input 
                                        type="text" 
                                        required
                                        value={newTitle}
                                        onChange={(e) => setNewTitle(e.target.value)}
                                        placeholder="e.g. Server Racks Q4"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all focus:bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description (Optional)</label>
                                    <textarea 
                                        value={newDesc}
                                        onChange={(e) => setNewDesc(e.target.value)}
                                        placeholder="Brief details about requirements..."
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[100px] focus:bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deadline</label>
                                    <input 
                                        type="date" 
                                        required
                                        value={newDeadline}
                                        onChange={(e) => setNewDeadline(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all focus:bg-white text-gray-700"
                                    />
                                </div>
                                <div className="pt-4 flex space-x-3">
                                    <button 
                                        type="button" 
                                        onClick={() => setIsModalOpen(false)}
                                        className="flex-1 bg-white border border-gray-200 text-gray-700 px-4 py-3 rounded-xl hover:bg-gray-50 hover:text-gray-900 transition-colors font-semibold"
                                    >
                                        Cancel
                                    </button>
                                    <button 
                                        type="submit" 
                                        className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-xl hover:bg-blue-700 transition-colors font-semibold shadow-md shadow-blue-200"
                                    >
                                        Publish RFQ
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
