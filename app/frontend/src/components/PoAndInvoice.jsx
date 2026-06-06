import { FileText, Download, Printer, Mail, Calculator, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function PoAndInvoice({ purchaseOrders, invoices, setInvoices, showToast }) {
    
    const handleGenerateInvoice = (po) => {
        // Check if invoice already exists
        if (invoices.find(inv => inv.poId === po.id)) {
            showToast(`Invoice for ${po.id} already exists.`);
            return;
        }

        const tax = po.total * 0.1; // 10% tax
        const newInvoice = {
            id: `INV-${Math.floor(Math.random() * 9000) + 1000}`,
            poId: po.id,
            vendorName: po.vendorName,
            amount: po.total,
            tax: tax,
            total: po.total + tax,
            status: 'Pending',
            date: new Date().toISOString().split('T')[0]
        };

        setInvoices([newInvoice, ...invoices]);
        showToast(`Successfully generated ${newInvoice.id}`);
    };

    const createInvoiceDocument = (inv) => {
        const doc = new jsPDF();
        
        // Header
        doc.setFontSize(22);
        doc.setTextColor(41, 128, 185);
        doc.text("VendorBridge Invoice", 14, 22);
        
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`Invoice Number: ${inv.id}`, 14, 30);
        doc.text(`PO Reference: ${inv.poId}`, 14, 35);
        doc.text(`Date: ${inv.date}`, 14, 40);
        doc.text(`Status: ${inv.status}`, 14, 45);

        // Vendor Info
        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text("Billed To:", 14, 60);
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(inv.vendorName, 14, 65);
        
        // Table
        autoTable(doc, {
            startY: 75,
            head: [['Description', 'Amount', 'Tax (10%)', 'Total']],
            body: [
                [`Procurement items for ${inv.poId}`, `$${inv.amount.toLocaleString()}`, `$${inv.tax.toLocaleString()}`, `$${inv.total.toLocaleString()}`]
            ],
            theme: 'grid',
            headStyles: { fillColor: [41, 128, 185] }
        });

        // Total
        const finalY = doc.lastAutoTable.finalY || 75;
        doc.setFontSize(14);
        doc.setTextColor(0);
        doc.text(`Total Due: $${inv.total.toLocaleString()}`, 14, finalY + 15);

        // Footer
        doc.setFontSize(10);
        doc.setTextColor(150);
        doc.text("Thank you for your business. Generated via VendorBridge ERP.", 14, 280);

        return doc;
    };

    const handlePrint = (inv) => {
        const doc = createInvoiceDocument(inv);
        doc.autoPrint();
        const blob = doc.output('blob');
        const url = URL.createObjectURL(blob);
        window.open(url, '_blank');
        showToast(`Opening print dialog for ${inv.id}`);
    };

    const handleDownloadPDF = (inv) => {
        const doc = createInvoiceDocument(inv);
        doc.save(`${inv.id}.pdf`);
        showToast(`Downloaded ${inv.id}.pdf`);
    };

    const handleEmail = (inv) => {
        const subject = encodeURIComponent(`Invoice ${inv.id} from VendorBridge`);
        const body = encodeURIComponent(`Hello ${inv.vendorName},\n\nPlease find the details for Invoice ${inv.id} attached to PO ${inv.poId}.\n\nTotal Due: $${inv.total.toLocaleString()}\nDate: ${inv.date}\nStatus: ${inv.status}\n\nThank you,\nVendorBridge Admin`);
        window.location.href = `mailto:finance@${inv.vendorName.replace(/\s+/g, '').toLowerCase()}.com?subject=${subject}&body=${body}`;
        showToast(`Opened email client for ${inv.vendorName}`);
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-8 w-full max-w-7xl mx-auto"
        >
            <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 tracking-tight">Purchase Orders & Invoices</h2>
                <p className="text-gray-500 font-medium mt-1">Manage official procurement documents and tax calculations.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Purchase Orders Section */}
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <FileText className="text-blue-500" /> Active Purchase Orders
                    </h3>
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="divide-y divide-gray-100">
                            {purchaseOrders.map((po, i) => (
                                <motion.div 
                                    initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                    key={po.id} className="p-6 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <h4 className="font-black text-gray-900 text-lg">{po.id}</h4>
                                            <p className="text-blue-600 font-bold">{po.vendorName}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-black text-gray-900">${po.total.toLocaleString()}</p>
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{po.date}</p>
                                        </div>
                                    </div>
                                    <div className="flex gap-2 mt-4">
                                        <button onClick={() => handleGenerateInvoice(po)} className="flex-1 bg-gray-900 hover:bg-black text-white py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-md">
                                            <Calculator size={16} /> Generate Invoice
                                        </button>
                                        <button onClick={() => showToast('Cannot print a PO without an invoice. Generate invoice first.')} className="px-4 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl flex items-center justify-center transition-colors">
                                            <Printer size={18} />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                            {purchaseOrders.length === 0 && (
                                <p className="p-8 text-center text-gray-500 font-medium">No purchase orders found.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Invoices Section */}
                <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                        <FileText className="text-purple-500" /> Generated Invoices
                    </h3>
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="divide-y divide-gray-100">
                            {invoices.map((inv, i) => (
                                <motion.div 
                                    initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }}
                                    key={inv.id} className="p-6 hover:bg-gray-50 transition-colors"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div>
                                            <div className="flex items-center gap-2">
                                                <h4 className="font-black text-gray-900 text-lg">{inv.id}</h4>
                                                <span className={`px-2 py-0.5 rounded-md text-xs font-bold uppercase ${inv.status === 'Paid' ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
                                                    {inv.status}
                                                </span>
                                            </div>
                                            <p className="text-sm text-gray-500 font-medium mt-1">Ref: {inv.poId} • {inv.vendorName}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-black text-purple-600">${inv.total.toLocaleString()}</p>
                                            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Base: ${inv.amount.toLocaleString()} + Tax: ${inv.tax.toLocaleString()}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="grid grid-cols-3 gap-2 mt-5">
                                        <button onClick={() => handleDownloadPDF(inv)} className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
                                            <Download size={16} /> PDF
                                        </button>
                                        <button onClick={() => handlePrint(inv)} className="bg-white border border-gray-200 hover:border-gray-300 text-gray-700 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
                                            <Printer size={16} /> Print
                                        </button>
                                        <button onClick={() => handleEmail(inv)} className="bg-blue-50 text-blue-700 hover:bg-blue-100 py-2 rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all">
                                            <Mail size={16} /> Email
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                            {invoices.length === 0 && (
                                <p className="p-8 text-center text-gray-500 font-medium">No invoices generated yet.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </motion.div>
    );
}
