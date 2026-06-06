import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, UploadCloud, Info } from 'lucide-react';

export default function QuotationSubmission() {
    const [selectedRfq, setSelectedRfq] = useState('RFQ-002');
    const [price, setPrice] = useState('');
    const [timeline, setTimeline] = useState('');
    const [notes, setNotes] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-4xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Submit Quotation</h2>
                <p className="text-gray-500 font-medium mt-1">Vendor Portal: Respond to procurement requests with your best offer.</p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white">
                    <div className="flex items-center gap-2 mb-2">
                        <Info size={20} className="text-blue-200" />
                        <span className="font-bold tracking-wider uppercase text-sm text-blue-200">Active Request</span>
                    </div>
                    <h3 className="text-2xl font-black">Office Furniture (RFQ-002)</h3>
                    <p className="text-blue-100 mt-2 font-medium">Deadline: 2026-06-20</p>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Total Price (USD)</label>
                            <input 
                                type="number" 
                                required
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="e.g. 12000"
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-semibold"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Delivery Timeline</label>
                            <input 
                                type="text" 
                                required
                                value={timeline}
                                onChange={(e) => setTimeline(e.target.value)}
                                placeholder="e.g. 3 weeks"
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-semibold"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Notes / Comments</label>
                        <textarea 
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Add any specific conditions, warranties, or comments..."
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all min-h-[120px] font-medium"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Attachments (Quotations / Specs)</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 hover:bg-gray-50 hover:border-blue-400 transition-colors cursor-pointer">
                            <UploadCloud size={40} className="text-gray-400 mb-3" />
                            <p className="font-bold text-gray-700">Click to upload or drag and drop</p>
                            <p className="text-sm mt-1">PDF, DOCX up to 10MB</p>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex justify-end">
                        <button 
                            type="submit" 
                            disabled={submitted}
                            className={`px-8 py-3 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg
                                ${submitted ? 'bg-green-500 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-200'}`}
                        >
                            {submitted ? 'Submitted Successfully!' : (
                                <>Submit Quotation <Send size={18} /></>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </motion.div>
    );
}
