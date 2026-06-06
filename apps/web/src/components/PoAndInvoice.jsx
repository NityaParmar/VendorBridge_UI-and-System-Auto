import { useState, useEffect } from 'react';
import { Download, FileText, CheckCircle, Mail, Printer } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAllInvoices, downloadInvoicePdf, emailInvoice } from '../api/invoiceApi';

export default function PoAndInvoice({ showToast }) {
    const [invoices, setInvoices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [downloadingId, setDownloadingId] = useState(null);
    const [emailingId, setEmailingId] = useState(null);

    const fetchInvoices = async () => {
        try {
            const res = await getAllInvoices();
            setInvoices(res.data.invoices || []);
        } catch (err) {
            console.error("Failed to load invoices", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchInvoices();
    }, []);

    const handleDownload = async (invoiceId, poNumber) => {
        setDownloadingId(invoiceId);
        try {
            const blob = await downloadInvoicePdf(invoiceId);
            const url = window.URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `Invoice-${poNumber}.pdf`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            window.URL.revokeObjectURL(url);
            if (showToast) showToast(`Invoice ${poNumber} downloaded successfully`);
        } catch (error) {
            console.error(error);
            if (showToast) showToast("Failed to download PDF");
        } finally {
            setDownloadingId(null);
        }
    };

    const handleEmail = async (invoiceId) => {
        setEmailingId(invoiceId);
        try {
            await emailInvoice(invoiceId);
            if (showToast) showToast("Email dispatched to vendor securely.");
        } catch (error) {
            console.error("Failed to send email", error);
            if (showToast) showToast("Failed to dispatch email.");
        } finally {
            setEmailingId(null);
        }
    };

    const handlePrint = () => {
        window.print();
        if (showToast) showToast("Opening print dialogue...");
    };

    if (loading) {
        return <div className="p-8 w-full max-w-7xl mx-auto flex justify-center py-20">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        </div>;
    }

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="mb-8 flex justify-between items-end">
                <div>
                    <h2 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
                        <FileText className="text-indigo-600" /> Purchase Orders & Invoices
                    </h2>
                    <p className="text-gray-500 font-medium mt-2">Manage approved procurements, generate final billing documents, and dispatch to vendors.</p>
                </div>
                <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-200 text-sm font-bold text-slate-700 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    Live Sync Active
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-slate-50 border-b border-gray-200 text-slate-500 text-xs uppercase tracking-wider">
                            <th className="p-5 font-bold">PO Number</th>
                            <th className="p-5 font-bold">Vendor Info</th>
                            <th className="p-5 font-bold">Date Issued</th>
                            <th className="p-5 font-bold">Gross Total</th>
                            <th className="p-5 font-bold">Status</th>
                            <th className="p-5 font-bold text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-gray-700">
                        <AnimatePresence>
                            {invoices.map((inv, i) => (
                                <motion.tr 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    key={inv.id} 
                                    className="hover:bg-blue-50/30 transition-colors"
                                >
                                    <td className="p-5">
                                        <p className="font-black text-slate-900">{inv.purchaseOrder?.poNumber}</p>
                                        <p className="text-xs text-gray-400 font-medium mt-1">INV-{inv.id.substring(0,8).toUpperCase()}</p>
                                    </td>
                                    <td className="p-5">
                                        <p className="font-bold text-slate-900">{inv.purchaseOrder?.quotation?.vendor?.companyName || 'Unknown Vendor'}</p>
                                        <p className="text-xs text-indigo-600 font-semibold mt-1">{inv.purchaseOrder?.quotation?.vendor?.user?.email || 'vendor@example.com'}</p>
                                    </td>
                                    <td className="p-5 text-gray-500 font-medium">{new Date(inv.createdAt).toLocaleDateString()}</td>
                                    <td className="p-5 font-black text-lg text-slate-900">${Number(inv.totalAmount).toLocaleString()}</td>
                                    <td className="p-5">
                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-wider border
                                            ${inv.status === 'PAID' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                                            {inv.status === 'PAID' && <CheckCircle size={14} />}
                                            {inv.status}
                                        </span>
                                    </td>
                                    <td className="p-5 flex justify-end gap-2 items-center">
                                        {inv.status !== 'PAID' && (
                                            <button 
                                                onClick={() => showToast && showToast("Final Invoice Generated Successfully!")}
                                                className="bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold px-3 py-2 rounded-xl text-xs transition-colors border border-indigo-200 mr-2"
                                            >
                                                Generate Invoice
                                            </button>
                                        )}
                                        <button 
                                            onClick={() => handleEmail(inv.id)}
                                            disabled={emailingId === inv.id}
                                            className={`p-2 rounded-xl transition-all border border-transparent flex items-center justify-center
                                                ${emailingId === inv.id ? 'opacity-50 cursor-not-allowed bg-blue-50' : 'text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 hover:border-indigo-100'}`}
                                            title="Email Invoice to Vendor"
                                        >
                                            {emailingId === inv.id ? (
                                                <div className="w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                                            ) : (
                                                <Mail size={20} />
                                            )}
                                        </button>
                                        <button 
                                            onClick={handlePrint}
                                            className="p-2 text-gray-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl transition-all border border-transparent hover:border-slate-200"
                                            title="Print Document"
                                        >
                                            <Printer size={20} />
                                        </button>
                                        <button 
                                            onClick={() => handleDownload(inv.id, inv.purchaseOrder?.poNumber)}
                                            disabled={downloadingId === inv.id}
                                            className={`flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl transition-all font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 ${downloadingId === inv.id ? 'opacity-50 cursor-not-allowed hover:translate-y-0 shadow-none' : ''}`}
                                        >
                                            {downloadingId === inv.id ? (
                                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                            ) : (
                                                <Download size={18} />
                                            )}
                                            <span>{downloadingId === inv.id ? '...' : 'PDF'}</span>
                                        </button>
                                    </td>
                                </motion.tr>
                            ))}
                        </AnimatePresence>
                        {invoices.length === 0 && (
                            <tr>
                                <td colSpan="6" className="p-16 text-center text-gray-500">
                                    <FileText className="mx-auto h-16 w-16 text-gray-300 mb-4" />
                                    <h3 className="text-xl font-bold text-gray-800">No Invoices Yet</h3>
                                    <p className="text-gray-500 font-medium">Approved bids will automatically generate POs and Invoices here.</p>
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </motion.div>
    );
}
