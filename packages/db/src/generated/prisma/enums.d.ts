export declare const Role: {
    readonly ADMIN: "ADMIN";
    readonly PROCUREMENT_OFFICER: "PROCUREMENT_OFFICER";
    readonly MANAGER: "MANAGER";
    readonly VENDOR: "VENDOR";
};
export type Role = (typeof Role)[keyof typeof Role];
export declare const VendorStatus: {
    readonly ACTIVE: "ACTIVE";
    readonly BLACKLISTED: "BLACKLISTED";
    readonly PENDING_REVIEW: "PENDING_REVIEW";
};
export type VendorStatus = (typeof VendorStatus)[keyof typeof VendorStatus];
export declare const RfqStatus: {
    readonly DRAFT: "DRAFT";
    readonly ACTIVE: "ACTIVE";
    readonly UNDER_REVIEW: "UNDER_REVIEW";
    readonly APPROVED: "APPROVED";
    readonly CLOSED: "CLOSED";
};
export type RfqStatus = (typeof RfqStatus)[keyof typeof RfqStatus];
export declare const QuotationStatus: {
    readonly SUBMITTED: "SUBMITTED";
    readonly SELECTED: "SELECTED";
    readonly REJECTED: "REJECTED";
};
export type QuotationStatus = (typeof QuotationStatus)[keyof typeof QuotationStatus];
export declare const ApprovalAction: {
    readonly APPROVED: "APPROVED";
    readonly REJECTED: "REJECTED";
};
export type ApprovalAction = (typeof ApprovalAction)[keyof typeof ApprovalAction];
export declare const PoStatus: {
    readonly ISSUED: "ISSUED";
    readonly FULFILLED: "FULFILLED";
    readonly CANCELLED: "CANCELLED";
};
export type PoStatus = (typeof PoStatus)[keyof typeof PoStatus];
export declare const InvoiceStatus: {
    readonly UNPAID: "UNPAID";
    readonly PAID: "PAID";
    readonly OVERDUE: "OVERDUE";
};
export type InvoiceStatus = (typeof InvoiceStatus)[keyof typeof InvoiceStatus];
//# sourceMappingURL=enums.d.ts.map