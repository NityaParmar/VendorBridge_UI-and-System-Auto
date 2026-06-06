import { useState, useEffect } from 'react';
import { Plus, Search, Calendar, FileText, CheckCircle2, ChevronDown, Clock, Package } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllRfqs, createRfq } from '../api/rfqApi';

export default function RfqManagement({ showToast }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [isCreating, setIsCreating] = useState(false);
    const [rfqs, setRfqs] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchRfqs = async () => {
        setLoading(true);
        try {
            const response = await getAllRfqs();
            setRfqs(response.data.rfqs || []);
        } catch (err) {
            console.error("Failed to fetch RFQs", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRfqs();
    }, []);

    // Form state
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [deadline, setDeadline] = useState('');
    const [items, setItems] = useState([{ productName: '', quantity: 1 }]);

    const handleAddItem = () => {
        setItems([...items, { productName: '', quantity: 1 }]);
    };

    const handleItemChange = (index, field, value) => {
        const newItems = [...items];
        newItems[index][field] = value;
        setItems(newItems);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await createRfq({ title, description, deadline, items });
            if (showToast) showToast('RFQ created successfully!');
            setIsCreating(false);
            // reset
            setTitle('');
            setDescription('');
            setDeadline('');
            setItems([{ productName: '', quantity: 1 }]);
            fetchRfqs(); // Refresh list
        } catch (error) {
            console.error("Failed to create RFQ", error);
            if (showToast) showToast('Failed to create RFQ');
        }
    };

    const filteredRfqs = rfqs.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()));

    const getStatusStyle = (status) => {
        switch(status) {
            case 'ACTIVE': return 'bg-blue-50 text-blue-700 border-blue-200';
            case 'UNDER_REVIEW': return 'bg-orange-50 text-orange-700 border-orange-200';
            case 'APPROVED': return 'bg-green-50 text-green-700 border-green-200';
            default: return 'bg-gray-50 text-gray-700 border-gray-200';
        }
    };

    if (loading) {
        return <div className="p-8 w-full max-w-6xl mx-auto flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>;
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 w-full max-w-6xl mx-auto"
        >
            <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-gray-900 tracking-tight">RFQ Management</h2>
                    <p className="text-sm text-gray-500 font-medium mt-1">Create and monitor Requests for Quotation.</p>
                </div>
                
                {!isCreating ? (
                    <motion.button 
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIsCreating(true)}
                        className="flex items-center space-x-2 bg-blue-600 text-white px-5 py-2.5 rounded-xl font-semibold shadow-md shadow-blue-200"
                    >
                        <Plus size={20} />
                        <span>Create RFQ</span>
                    </motion.button>
                ) : (
                    <button 
                        onClick={() => setIsCreating(false)}
                        className="text-gray-500 hover:text-gray-800 font-semibold px-4 py-2"
                    >
                        Cancel
                    </button>
                )}
            </div>

            <AnimatePresence mode="wait">
                {isCreating ? (
                    <motion.div 
                        key="create-form"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8"
                    >
                        <h3 className="text-2xl font-bold text-gray-800 mb-6">New RFQ Details</h3>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">RFQ Title</label>
                                    <input 
                                        required type="text" value={title} onChange={(e) => setTitle(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                        placeholder="e.g. Office Laptops 2026"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">Submission Deadline</label>
                                    <input 
                                        required type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">Description</label>
                                <textarea 
                                    required value={description} onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none"
                                    placeholder="Provide detailed requirements..."
                                ></textarea>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-bold text-gray-700">Line Items</label>
                                    <button type="button" onClick={handleAddItem} className="text-sm text-blue-600 font-bold hover:text-blue-800 flex items-center gap-1">
                                        <Plus size={16} /> Add Item
                                    </button>
                                </div>
                                {items.map((item, index) => (
                                    <div key={index} className="flex gap-4">
                                        <input 
                                            required type="text" value={item.productName} onChange={(e) => handleItemChange(index, 'productName', e.target.value)}
                                            className="flex-1 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Product Name"
                                        />
                                        <input 
                                            required type="number" min="1" value={item.quantity} onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value))}
                                            className="w-32 px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
                                            placeholder="Qty"
                                        />
                                    </div>
                                ))}
                            </div>

                            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-blue-500/30">
                                Publish RFQ to Vendors
                            </button>
                        </form>
                    </motion.div>
                ) : (
                    <motion.div key="list-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
                        <div className="relative mb-6">
                            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                            <input 
                                type="text" placeholder="Search RFQs by title..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-200 rounded-2xl shadow-sm focus:ring-2 focus:ring-blue-500 outline-none text-lg"
                            />
                        </div>

                        {filteredRfqs.map((rfq) => (
                            <motion.div key={rfq.id} whileHover={{ y: -2 }} className="bg-white border border-gray-100 p-6 rounded-2xl shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <div className="flex items-start gap-5">
                                    <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                                        <FileText className="text-blue-600" size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-gray-900">{rfq.title}</h3>
                                        <p className="text-gray-500 text-sm mt-1 mb-3 line-clamp-2">{rfq.description}</p>
                                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-gray-500">
                                            <span className="flex items-center gap-1.5"><Calendar size={14}/> {new Date(rfq.deadline).toLocaleDateString()}</span>
                                            <span className={`px-2.5 py-1 rounded-md border ${getStatusStyle(rfq.status)}`}>{rfq.status}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex-shrink-0">
                                    <button className="w-full md:w-auto bg-gray-900 hover:bg-black text-white px-6 py-2.5 rounded-xl font-semibold transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                        
                        {filteredRfqs.length === 0 && (
                            <div className="text-center py-20">
                                <FileText className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                                <p className="text-xl font-bold text-gray-500">No active RFQs found.</p>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
