import { CheckCircle, ShieldCheck, Trophy, ArrowRight, TrendingDown } from 'lucide-react';
import { motion } from 'framer-motion';

export default function QuotationComparison({ bids }) {
    // Group bids by RFQ for comparison
    const rfqsWithBids = {};
    bids.forEach(bid => {
        if (!rfqsWithBids[bid.rfqName]) rfqsWithBids[bid.rfqName] = [];
        rfqsWithBids[bid.rfqName].push(bid);
    });

    const getLowestPriceBid = (bidArray) => {
        return bidArray.reduce((prev, curr) => prev.price < curr.price ? prev : curr);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Quotation Comparison</h2>
                <p className="text-gray-500 font-medium mt-1">Analyze side-by-side vendor quotes to select the best offer.</p>
            </div>

            <div className="space-y-12">
                {Object.entries(rfqsWithBids).map(([rfqName, rfqBids]) => {
                    const lowestBid = getLowestPriceBid(rfqBids);

                    return (
                        <div key={rfqName} className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                            <div className="bg-gray-900 px-8 py-5 flex justify-between items-center">
                                <div>
                                    <span className="text-blue-400 text-xs font-bold uppercase tracking-wider">Target RFQ</span>
                                    <h3 className="text-xl font-bold text-white mt-1">{rfqName}</h3>
                                </div>
                                <div className="bg-gray-800 text-gray-300 px-4 py-1.5 rounded-full text-sm font-semibold border border-gray-700">
                                    {rfqBids.length} Quotations Received
                                </div>
                            </div>

                            <div className="p-8 overflow-x-auto custom-scrollbar">
                                <div className="flex space-x-6 min-w-max">
                                    {rfqBids.sort((a,b) => a.price - b.price).map((bid, i) => {
                                        const isLowest = bid.id === lowestBid.id;
                                        
                                        return (
                                            <motion.div 
                                                initial={{ opacity: 0, x: 20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                transition={{ delay: i * 0.1 }}
                                                key={bid.id}
                                                className={`w-80 rounded-2xl border-2 flex flex-col transition-all ${isLowest ? 'border-green-400 shadow-[0_0_20px_rgba(74,222,128,0.2)] relative transform -translate-y-2' : 'border-gray-100 shadow-sm'}`}
                                            >
                                                {isLowest && (
                                                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 shadow-md">
                                                        <Trophy size={14} /> Best Price
                                                    </div>
                                                )}

                                                <div className={`p-6 border-b ${isLowest ? 'bg-green-50/50 border-green-100' : 'bg-gray-50 border-gray-100 rounded-t-2xl'}`}>
                                                    <h4 className="text-xl font-black text-gray-900">{bid.vendorName}</h4>
                                                    <div className="flex items-center gap-1.5 mt-2 text-sm text-gray-600 font-medium">
                                                        <ShieldCheck size={16} className={bid.rating >= 4.5 ? 'text-green-500' : 'text-blue-500'} />
                                                        Vendor Rating: {bid.rating}/5.0
                                                    </div>
                                                </div>

                                                <div className="p-6 flex-1 space-y-6">
                                                    <div>
                                                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Proposed Price</p>
                                                        <div className="flex items-end gap-2">
                                                            <p className={`text-4xl font-black ${isLowest ? 'text-green-600' : 'text-gray-900'}`}>
                                                                ${bid.price.toLocaleString()}
                                                            </p>
                                                            {isLowest && <TrendingDown size={24} className="text-green-500 mb-1" />}
                                                        </div>
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Delivery Timeline</p>
                                                        <p className="text-lg font-bold text-gray-800">{bid.deliveryTime}</p>
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">Status</p>
                                                        <p className="text-sm font-bold text-gray-700 capitalize">{bid.status}</p>
                                                    </div>
                                                </div>

                                                <div className="p-6 pt-0 mt-auto">
                                                    <button className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                                                        ${isLowest ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg shadow-green-200' : 'bg-gray-900 hover:bg-black text-white'}`}>
                                                        Proceed to Approval <ArrowRight size={18} />
                                                    </button>
                                                </div>
                                            </motion.div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>
        </motion.div>
    );
}
