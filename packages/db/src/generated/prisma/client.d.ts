import * as runtime from "@prisma/client/runtime/library";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model Vendor
 *
 */
export type Vendor = Prisma.VendorModel;
/**
 * Model Rfq
 *
 */
export type Rfq = Prisma.RfqModel;
/**
 * Model RfqItem
 *
 */
export type RfqItem = Prisma.RfqItemModel;
/**
 * Model RfqVendorAssignment
 *
 */
export type RfqVendorAssignment = Prisma.RfqVendorAssignmentModel;
/**
 * Model Quotation
 *
 */
export type Quotation = Prisma.QuotationModel;
/**
 * Model QuotationItem
 *
 */
export type QuotationItem = Prisma.QuotationItemModel;
/**
 * Model ApprovalWorkflow
 *
 */
export type ApprovalWorkflow = Prisma.ApprovalWorkflowModel;
/**
 * Model PurchaseOrder
 *
 */
export type PurchaseOrder = Prisma.PurchaseOrderModel;
/**
 * Model Invoice
 *
 */
export type Invoice = Prisma.InvoiceModel;
/**
 * Model ActivityLog
 *
 */
export type ActivityLog = Prisma.ActivityLogModel;
//# sourceMappingURL=client.d.ts.map