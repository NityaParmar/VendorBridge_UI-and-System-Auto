import { useState, useEffect } from 'react';
import { Trophy, Clock, DollarSign, Scale, ArrowRight, Activity, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllRfqs } from '../api/rfqApi';
import { getComparisonMatrix } from '../api/quotationApi';

export default function QuotationComparison() {
    const [rfqs, setRfqs] = useState([]);
    const [selectedRfqId, setSelectedRfqId] = useState('');
    const [matrix, setMatrix] = useState([]);
    const [loading, setLoading] = useState(true);
    const [matrixLoading, setMatrixLoading] = useState(false);

    useEffect(() => {
        const fetchRfqs = async () => {
            try {
                const response = await getAllRfqs();
                // We only need RFQs that are UNDER_REVIEW or have submissions
                const availableRfqs = (response.data.rfqs || []).filter(r => r.status === 'UNDER_REVIEW' || r.status === 'ACTIVE');
                setRfqs(availableRfqs);
                if (availableRfqs.length > 0) setSelectedRfqId(availableRfqs[0].id);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchRfqs();
    }, []);

    useEffect(() => {
        const fetchMatrix = async () => {
            if (!selectedRfqId) return;
            setMatrixLoading(true);
            try {
                const response = await getComparisonMatrix(selectedRfqId);
                setMatrix(response.data.matrix || []);
            } catch (err) {
                console.error(err);
                setMatrix([]);
            } finally {
                setMatrixLoading(false);
            }
        };
        fetchMatrix();
    }, [selectedRfqId]);

    const getLowestPriceBid = () => {
        if (matrix.length === 0) return null;
        return matrix.reduce((min, b) => b.totalComputedCost < min.totalComputedCost ? b : min);
    };

    const getFastestDeliveryBid = () => {
        if (matrix.length === 0) return null;
        return matrix.reduce((min, b) => parseInt(b.statedTimeline) < parseInt(min.statedTimeline) ? b : min);
    };

    const lowestBid = getLowestPriceBid();
    const fastestBid = getFastestDeliveryBid();

    if (loading) {
        return <div className="p-8 w-full max-w-7xl mx-auto flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>;
    }

    return (
        <div className="p-8 w-full max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
                        <Scale className="text-blue-600" /> Quotation Matrix
                    </h2>
                    <p className="text-gray-500 font-medium mt-1">Side-by-side analysis of vendor submissions</p>
                </div>
                
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                    <select 
                        value={selectedRfqId}
                        onChange={(e) => setSelectedRfqId(e.target.value)}
                        className="pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm font-semibold text-gray-800 appearance-none w-72"
                    >
                        {rfqs.length === 0 && <option>No RFQs available</option>}
                        {rfqs.map(rfq => (
                            <option key={rfq.id} value={rfq.id}>{rfq.title}</option>
                        ))}
                    </select>
                </div>
            </div>

            {matrixLoading ? (
                <div className="flex justify-center py-20">
                    <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                </div>
            ) : matrix.length === 0 ? (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-16 text-center">
                    <Activity className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                    <h3 className="text-2xl font-bold text-gray-800">Awaiting Submissions</h3>
                    <p className="text-gray-500 mt-2">No vendors have submitted quotations for this RFQ yet.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <AnimatePresence>
                        {matrix.map((bid, index) => {
                            const isLowest = lowestBid?.quotationId === bid.quotationId;
                            const isFastest = fastestBid?.quotationId === bid.quotationId;

                            return (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    key={bid.quotationId} 
                                    className={`relative bg-white rounded-2xl p-6 border-2 transition-all hover:-translate-y-1 hover:shadow-xl
                                        ${isLowest ? 'border-blue-500 shadow-[0_8px_30px_rgba(59,130,246,0.15)]' : 'border-gray-100 shadow-sm'}
                                    `}
                                >
                                    {isLowest && (
                                        <div className="absolute -top-4 inset-x-0 flex justify-center">
                                            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
                                                <Trophy size={14} /> Best Value
                                            </span>
                                        </div>
                                    )}

                                    <div className="text-center mb-6 pt-2">
                                        <h3 className="text-xl font-bold text-gray-900">{bid.vendorName}</h3>
                                        <div className="flex items-center justify-center gap-1 text-sm font-medium text-amber-500 mt-1">
                                            <span>★</span> {bid.vendorRating} Rating
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <div className="bg-gray-50 rounded-xl p-4 flex justify-between items-center">
                                            <div className="flex items-center gap-2 text-gray-600 font-semibold text-sm">
                                                <DollarSign size={16} /> Total Cost
                                            </div>
                                            <span className="text-2xl font-black text-gray-900">${bid.totalComputedCost.toLocaleString()}</span>
                                        </div>

                                        <div className={`rounded-xl p-4 flex justify-between items-center border ${isFastest ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-transparent'}`}>
                                            <div className={`flex items-center gap-2 font-semibold text-sm ${isFastest ? 'text-green-700' : 'text-gray-600'}`}>
                                                <Clock size={16} /> Est. Delivery
                                            </div>
                                            <span className={`font-bold ${isFastest ? 'text-green-800' : 'text-gray-900'}`}>{bid.statedTimeline}</span>
                                        </div>
                                    </div>

                                    {/* Breakdown Preview */}
                                    <div className="mt-6 border-t border-gray-100 pt-4">
                                        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Line Item Preview</h4>
                                        <div className="space-y-2">
                                            {bid.breakdownLines.slice(0, 3).map((line, i) => (
                                                <div key={i} className="flex justify-between text-sm">
                                                    <span className="text-gray-600">{line.product} <span className="text-gray-400 text-xs">x{line.qty}</span></span>
                                                    <span className="font-semibold text-gray-900">${line.quotedUnitCost}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <button className="w-full mt-8 bg-gray-900 hover:bg-black text-white py-3 rounded-xl font-semibold transition-all shadow-md flex items-center justify-center gap-2">
                                        Review Details <ArrowRight size={16} />
                                    </button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            )}
        </div>
    );
}
