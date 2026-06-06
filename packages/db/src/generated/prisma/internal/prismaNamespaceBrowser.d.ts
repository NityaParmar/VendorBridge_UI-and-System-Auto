import * as runtime from "@prisma/client/runtime/index-browser";
export type * from '../models.js';
export type * from './prismaNamespace.js';
export declare const Decimal: typeof runtime.Decimal;
export declare const NullTypes: {
    DbNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.DbNull);
    JsonNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.JsonNull);
    AnyNull: (new (secret: never) => typeof runtime.objectEnumValues.instances.AnyNull);
};
/**
 * Helper for filtering JSON entries that have `null` on the database (empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const DbNull: any;
/**
 * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const JsonNull: any;
/**
 * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
 *
 * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
 */
export declare const AnyNull: any;
export declare const ModelName: {
    readonly User: "User";
    readonly Vendor: "Vendor";
    readonly Rfq: "Rfq";
    readonly RfqItem: "RfqItem";
    readonly RfqVendorAssignment: "RfqVendorAssignment";
    readonly Quotation: "Quotation";
    readonly QuotationItem: "QuotationItem";
    readonly ApprovalWorkflow: "ApprovalWorkflow";
    readonly PurchaseOrder: "PurchaseOrder";
    readonly Invoice: "Invoice";
    readonly ActivityLog: "ActivityLog";
};
export type ModelName = (typeof ModelName)[keyof typeof ModelName];
export declare const TransactionIsolationLevel: {
    readonly ReadUncommitted: "ReadUncommitted";
    readonly ReadCommitted: "ReadCommitted";
    readonly RepeatableRead: "RepeatableRead";
    readonly Serializable: "Serializable";
};
export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];
export declare const UserScalarFieldEnum: {
    readonly id: "id";
    readonly name: "name";
    readonly email: "email";
    readonly passwordHash: "passwordHash";
    readonly role: "role";
    readonly createdAt: "createdAt";
};
export type UserScalarFieldEnum = (typeof UserScalarFieldEnum)[keyof typeof UserScalarFieldEnum];
export declare const VendorScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly companyName: "companyName";
    readonly gstNumber: "gstNumber";
    readonly contactPhone: "contactPhone";
    readonly category: "category";
    readonly status: "status";
    readonly rating: "rating";
};
export type VendorScalarFieldEnum = (typeof VendorScalarFieldEnum)[keyof typeof VendorScalarFieldEnum];
export declare const RfqScalarFieldEnum: {
    readonly id: "id";
    readonly createdBy: "createdBy";
    readonly title: "title";
    readonly description: "description";
    readonly attachmentUrl: "attachmentUrl";
    readonly deadline: "deadline";
    readonly status: "status";
    readonly createdAt: "createdAt";
};
export type RfqScalarFieldEnum = (typeof RfqScalarFieldEnum)[keyof typeof RfqScalarFieldEnum];
export declare const RfqItemScalarFieldEnum: {
    readonly id: "id";
    readonly rfqId: "rfqId";
    readonly productName: "productName";
    readonly quantity: "quantity";
};
export type RfqItemScalarFieldEnum = (typeof RfqItemScalarFieldEnum)[keyof typeof RfqItemScalarFieldEnum];
export declare const RfqVendorAssignmentScalarFieldEnum: {
    readonly rfqId: "rfqId";
    readonly vendorId: "vendorId";
};
export type RfqVendorAssignmentScalarFieldEnum = (typeof RfqVendorAssignmentScalarFieldEnum)[keyof typeof RfqVendorAssignmentScalarFieldEnum];
export declare const QuotationScalarFieldEnum: {
    readonly id: "id";
    readonly rfqId: "rfqId";
    readonly vendorId: "vendorId";
    readonly deliveryTimelineDays: "deliveryTimelineDays";
    readonly notes: "notes";
    readonly status: "status";
    readonly createdAt: "createdAt";
};
export type QuotationScalarFieldEnum = (typeof QuotationScalarFieldEnum)[keyof typeof QuotationScalarFieldEnum];
export declare const QuotationItemScalarFieldEnum: {
    readonly id: "id";
    readonly quotationId: "quotationId";
    readonly rfqItemId: "rfqItemId";
    readonly unitPrice: "unitPrice";
};
export type QuotationItemScalarFieldEnum = (typeof QuotationItemScalarFieldEnum)[keyof typeof QuotationItemScalarFieldEnum];
export declare const ApprovalWorkflowScalarFieldEnum: {
    readonly id: "id";
    readonly rfqId: "rfqId";
    readonly selectedQuotationId: "selectedQuotationId";
    readonly reviewedBy: "reviewedBy";
    readonly action: "action";
    readonly remarks: "remarks";
    readonly createdAt: "createdAt";
};
export type ApprovalWorkflowScalarFieldEnum = (typeof ApprovalWorkflowScalarFieldEnum)[keyof typeof ApprovalWorkflowScalarFieldEnum];
export declare const PurchaseOrderScalarFieldEnum: {
    readonly id: "id";
    readonly poNumber: "poNumber";
    readonly rfqId: "rfqId";
    readonly quotationId: "quotationId";
    readonly status: "status";
    readonly createdAt: "createdAt";
};
export type PurchaseOrderScalarFieldEnum = (typeof PurchaseOrderScalarFieldEnum)[keyof typeof PurchaseOrderScalarFieldEnum];
export declare const InvoiceScalarFieldEnum: {
    readonly id: "id";
    readonly purchaseOrderId: "purchaseOrderId";
    readonly subtotal: "subtotal";
    readonly taxAmount: "taxAmount";
    readonly totalAmount: "totalAmount";
    readonly status: "status";
    readonly createdAt: "createdAt";
};
export type InvoiceScalarFieldEnum = (typeof InvoiceScalarFieldEnum)[keyof typeof InvoiceScalarFieldEnum];
export declare const ActivityLogScalarFieldEnum: {
    readonly id: "id";
    readonly userId: "userId";
    readonly actionType: "actionType";
    readonly description: "description";
    readonly createdAt: "createdAt";
};
export type ActivityLogScalarFieldEnum = (typeof ActivityLogScalarFieldEnum)[keyof typeof ActivityLogScalarFieldEnum];
export declare const SortOrder: {
    readonly asc: "asc";
    readonly desc: "desc";
};
export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];
export declare const QueryMode: {
    readonly default: "default";
    readonly insensitive: "insensitive";
};
export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];
export declare const NullsOrder: {
    readonly first: "first";
    readonly last: "last";
};
export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];
//# sourceMappingURL=prismaNamespaceBrowser.d.ts.map