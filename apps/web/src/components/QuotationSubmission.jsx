import { useState, useEffect } from 'react';
import { Send, FileText, Calendar, DollarSign, PenTool } from 'lucide-react';
import { motion } from 'framer-motion';
import { getAllRfqs } from '../api/rfqApi';
import { submitQuotation } from '../api/quotationApi';

export default function QuotationSubmission({ showToast }) {
    const [rfqs, setRfqs] = useState([]);
    const [loading, setLoading] = useState(true);

    const [selectedRfqId, setSelectedRfqId] = useState('');
    const [deliveryTimelineDays, setDeliveryTimelineDays] = useState('');
    const [notes, setNotes] = useState('');
    const [itemPrices, setItemPrices] = useState({}); // { [rfqItemId]: unitPrice }

    useEffect(() => {
        const fetchRfqs = async () => {
            try {
                const response = await getAllRfqs();
                // We should only show ACTIVE RFQs for bidding
                const activeRfqs = (response.data.rfqs || []).filter(r => r.status === 'ACTIVE');
                setRfqs(activeRfqs);
                if (activeRfqs.length > 0) setSelectedRfqId(activeRfqs[0].id);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchRfqs();
    }, []);

    const selectedRfq = rfqs.find(r => r.id === selectedRfqId);

    const handlePriceChange = (rfqItemId, price) => {
        setItemPrices({ ...itemPrices, [rfqItemId]: Number(price) });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedRfq) return;

        try {
            const formattedItemPrices = Object.keys(itemPrices).map(id => ({
                rfqItemId: id,
                unitPrice: itemPrices[id]
            }));

            await submitQuotation({
                rfqId: selectedRfq.id,
                deliveryTimelineDays: Number(deliveryTimelineDays),
                notes,
                itemPrices: formattedItemPrices
            });

            if (showToast) showToast('Quotation submitted successfully!');
            // Reset
            setDeliveryTimelineDays('');
            setNotes('');
            setItemPrices({});
        } catch (error) {
            console.error(error);
            if (showToast) showToast('Failed to submit quotation. Only registered vendors can bid.');
        }
    };

    if (loading) {
        return <div className="p-8 w-full max-w-7xl mx-auto flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>;
    }

    if (rfqs.length === 0) {
        return (
            <div className="p-8 w-full max-w-4xl mx-auto text-center py-20">
                <FileText className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                <h2 className="text-3xl font-bold text-gray-800 tracking-tight">No Active RFQs</h2>
                <p className="text-gray-500 mt-2">There are currently no active RFQs available for bidding.</p>
            </div>
        );
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-8 w-full max-w-4xl mx-auto">
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                    <PenTool className="text-blue-600" /> Submit Quotation
                </h2>
                <p className="text-gray-500 font-medium mt-1">Provide your best pricing for active procurement requests.</p>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-xl border border-gray-100 p-8 space-y-8">
                
                {/* Select RFQ */}
                <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-700">Select Target RFQ</label>
                    <select 
                        value={selectedRfqId}
                        onChange={(e) => setSelectedRfqId(e.target.value)}
                        className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-900 appearance-none"
                    >
                        {rfqs.map(rfq => (
                            <option key={rfq.id} value={rfq.id}>{rfq.title}</option>
                        ))}
                    </select>
                </div>

                {selectedRfq && (
                    <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-5 mb-8">
                        <h4 className="font-bold text-blue-900 mb-2">RFQ Requirements</h4>
                        <p className="text-sm text-blue-800 mb-4">{selectedRfq.description}</p>
                        
                        <div className="space-y-3">
                            <h5 className="font-semibold text-sm text-gray-700">Line Items to Quote:</h5>
                            {selectedRfq.items && selectedRfq.items.map(item => (
                                <div key={item.id} className="flex flex-col md:flex-row md:items-center justify-between bg-white p-3 rounded-lg border border-gray-100 gap-4">
                                    <div className="flex-1 font-medium text-gray-800">{item.productName} <span className="text-gray-400 text-sm ml-2">(Qty: {item.quantity})</span></div>
                                    <div className="flex items-center gap-2">
                                        <label className="text-sm font-semibold text-gray-500">Unit Rate: </label>
                                        <div className="relative">
                                            <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={14} />
                                            <input 
                                                type="number" required min="0.01" step="0.01"
                                                value={itemPrices[item.id] || ''}
                                                onChange={(e) => handlePriceChange(item.id, e.target.value)}
                                                className="w-32 pl-8 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-blue-500"
                                                placeholder="0.00"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <label className="text-sm font-bold text-gray-700">Delivery Timeline (Days)</label>
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                            <input 
                                type="number" required min="1"
                                value={deliveryTimelineDays} onChange={(e) => setDeliveryTimelineDays(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="e.g. 14"
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-3">
                    <label className="text-sm font-bold text-gray-700">Vendor Notes / Terms</label>
                    <textarea 
                        value={notes} onChange={(e) => setNotes(e.target.value)}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32 resize-none"
                        placeholder="Specify any conditions, warranties, or payment terms..."
                    ></textarea>
                </div>

                <button 
                    type="submit" 
                    className="w-full bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                    <Send size={18} /> Submit Official Quotation
                </button>
            </form>
        </motion.div>
    );
}
