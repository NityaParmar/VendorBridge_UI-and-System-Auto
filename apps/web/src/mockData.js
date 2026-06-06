export const mockMetrics = {
  admin: {
    totalSpend: "$5.2M",
    activeVendors: 15,
    openRfqs: 12,
    pendingApprovals: 20
  },
  vendor: {
    rfqsWon: 3,
    pendingSubmissions: 2,
    activeContracts: 4,
    revenue: "$124,500"
  }
};

export const pendingBids = [
  { id: "BID-991", vendorName: "TechCorp Global", rfqId: "RFQ-2026-A1", rfqName: "Enterprise Laptops Q3", price: 450000, deliveryTime: "14 Days", status: "PENDING" },
  { id: "BID-992", vendorName: "Nexus Hardware Co.", rfqId: "RFQ-2026-A1", rfqName: "Enterprise Laptops Q3", price: 435000, deliveryTime: "21 Days", status: "PENDING" },
  { id: "BID-993", vendorName: "CloudNet Systems", rfqId: "RFQ-2026-B4", rfqName: "Data Center Servers", price: 1200000, deliveryTime: "45 Days", status: "PENDING" },
  { id: "BID-994", vendorName: "SecureTech Solutions", rfqId: "RFQ-2026-C2", rfqName: "Firewall Appliances", price: 85000, deliveryTime: "7 Days", status: "PENDING" },
  { id: "BID-995", vendorName: "OfficePlus Direct", rfqId: "RFQ-2026-D9", rfqName: "Ergonomic Chairs", price: 24000, deliveryTime: "10 Days", status: "PENDING" }
];

export const timelineEvents = [
  { id: 1, action: "RFQ Created", description: "Data Center Servers RFQ published.", time: "2 hours ago" },
  { id: 2, action: "Bid Submitted", description: "TechCorp Global submitted a $450k bid.", time: "5 hours ago" },
  { id: 3, action: "PO Issued", description: "Purchase Order #PO-882 sent to Nexus Hardware.", time: "1 day ago" },
  { id: 4, action: "Vendor Approved", description: "CloudNet Systems onboarded successfully.", time: "2 days ago" }
];
