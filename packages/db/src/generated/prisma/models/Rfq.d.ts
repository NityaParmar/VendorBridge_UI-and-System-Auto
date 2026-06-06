import type * as runtime from "@prisma/client/runtime/library";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Rfq
 *
 */
export type RfqModel = runtime.Types.Result.DefaultSelection<Prisma.$RfqPayload>;
export type AggregateRfq = {
    _count: RfqCountAggregateOutputType | null;
    _min: RfqMinAggregateOutputType | null;
    _max: RfqMaxAggregateOutputType | null;
};
export type RfqMinAggregateOutputType = {
    id: string | null;
    createdBy: string | null;
    title: string | null;
    description: string | null;
    attachmentUrl: string | null;
    deadline: Date | null;
    status: $Enums.RfqStatus | null;
    createdAt: Date | null;
};
export type RfqMaxAggregateOutputType = {
    id: string | null;
    createdBy: string | null;
    title: string | null;
    description: string | null;
    attachmentUrl: string | null;
    deadline: Date | null;
    status: $Enums.RfqStatus | null;
    createdAt: Date | null;
};
export type RfqCountAggregateOutputType = {
    id: number;
    createdBy: number;
    title: number;
    description: number;
    attachmentUrl: number;
    deadline: number;
    status: number;
    createdAt: number;
    _all: number;
};
export type RfqMinAggregateInputType = {
    id?: true;
    createdBy?: true;
    title?: true;
    description?: true;
    attachmentUrl?: true;
    deadline?: true;
    status?: true;
    createdAt?: true;
};
export type RfqMaxAggregateInputType = {
    id?: true;
    createdBy?: true;
    title?: true;
    description?: true;
    attachmentUrl?: true;
    deadline?: true;
    status?: true;
    createdAt?: true;
};
export type RfqCountAggregateInputType = {
    id?: true;
    createdBy?: true;
    title?: true;
    description?: true;
    attachmentUrl?: true;
    deadline?: true;
    status?: true;
    createdAt?: true;
    _all?: true;
};
export type RfqAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Rfq to aggregate.
     */
    where?: Prisma.RfqWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rfqs to fetch.
     */
    orderBy?: Prisma.RfqOrderByWithRelationInput | Prisma.RfqOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RfqWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rfqs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rfqs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Rfqs
    **/
    _count?: true | RfqCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RfqMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RfqMaxAggregateInputType;
};
export type GetRfqAggregateType<T extends RfqAggregateArgs> = {
    [P in keyof T & keyof AggregateRfq]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRfq[P]> : Prisma.GetScalarType<T[P], AggregateRfq[P]>;
};
export type RfqGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqWhereInput;
    orderBy?: Prisma.RfqOrderByWithAggregationInput | Prisma.RfqOrderByWithAggregationInput[];
    by: Prisma.RfqScalarFieldEnum[] | Prisma.RfqScalarFieldEnum;
    having?: Prisma.RfqScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RfqCountAggregateInputType | true;
    _min?: RfqMinAggregateInputType;
    _max?: RfqMaxAggregateInputType;
};
export type RfqGroupByOutputType = {
    id: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl: string | null;
    deadline: Date;
    status: $Enums.RfqStatus;
    createdAt: Date;
    _count: RfqCountAggregateOutputType | null;
    _min: RfqMinAggregateOutputType | null;
    _max: RfqMaxAggregateOutputType | null;
};
type GetRfqGroupByPayload<T extends RfqGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RfqGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RfqGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RfqGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RfqGroupByOutputType[P]>;
}>>;
export type RfqWhereInput = {
    AND?: Prisma.RfqWhereInput | Prisma.RfqWhereInput[];
    OR?: Prisma.RfqWhereInput[];
    NOT?: Prisma.RfqWhereInput | Prisma.RfqWhereInput[];
    id?: Prisma.UuidFilter<"Rfq"> | string;
    createdBy?: Prisma.UuidFilter<"Rfq"> | string;
    title?: Prisma.StringFilter<"Rfq"> | string;
    description?: Prisma.StringFilter<"Rfq"> | string;
    attachmentUrl?: Prisma.StringNullableFilter<"Rfq"> | string | null;
    deadline?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
    status?: Prisma.EnumRfqStatusFilter<"Rfq"> | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
    creator?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    items?: Prisma.RfqItemListRelationFilter;
    invitedVendors?: Prisma.RfqVendorAssignmentListRelationFilter;
    quotations?: Prisma.QuotationListRelationFilter;
    approvalWorkflows?: Prisma.ApprovalWorkflowListRelationFilter;
    purchaseOrders?: Prisma.PurchaseOrderListRelationFilter;
};
export type RfqOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    attachmentUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    deadline?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    creator?: Prisma.UserOrderByWithRelationInput;
    items?: Prisma.RfqItemOrderByRelationAggregateInput;
    invitedVendors?: Prisma.RfqVendorAssignmentOrderByRelationAggregateInput;
    quotations?: Prisma.QuotationOrderByRelationAggregateInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowOrderByRelationAggregateInput;
    purchaseOrders?: Prisma.PurchaseOrderOrderByRelationAggregateInput;
};
export type RfqWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RfqWhereInput | Prisma.RfqWhereInput[];
    OR?: Prisma.RfqWhereInput[];
    NOT?: Prisma.RfqWhereInput | Prisma.RfqWhereInput[];
    createdBy?: Prisma.UuidFilter<"Rfq"> | string;
    title?: Prisma.StringFilter<"Rfq"> | string;
    description?: Prisma.StringFilter<"Rfq"> | string;
    attachmentUrl?: Prisma.StringNullableFilter<"Rfq"> | string | null;
    deadline?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
    status?: Prisma.EnumRfqStatusFilter<"Rfq"> | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
    creator?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    items?: Prisma.RfqItemListRelationFilter;
    invitedVendors?: Prisma.RfqVendorAssignmentListRelationFilter;
    quotations?: Prisma.QuotationListRelationFilter;
    approvalWorkflows?: Prisma.ApprovalWorkflowListRelationFilter;
    purchaseOrders?: Prisma.PurchaseOrderListRelationFilter;
}, "id">;
export type RfqOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    attachmentUrl?: Prisma.SortOrderInput | Prisma.SortOrder;
    deadline?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.RfqCountOrderByAggregateInput;
    _max?: Prisma.RfqMaxOrderByAggregateInput;
    _min?: Prisma.RfqMinOrderByAggregateInput;
};
export type RfqScalarWhereWithAggregatesInput = {
    AND?: Prisma.RfqScalarWhereWithAggregatesInput | Prisma.RfqScalarWhereWithAggregatesInput[];
    OR?: Prisma.RfqScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RfqScalarWhereWithAggregatesInput | Prisma.RfqScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Rfq"> | string;
    createdBy?: Prisma.UuidWithAggregatesFilter<"Rfq"> | string;
    title?: Prisma.StringWithAggregatesFilter<"Rfq"> | string;
    description?: Prisma.StringWithAggregatesFilter<"Rfq"> | string;
    attachmentUrl?: Prisma.StringNullableWithAggregatesFilter<"Rfq"> | string | null;
    deadline?: Prisma.DateTimeWithAggregatesFilter<"Rfq"> | Date | string;
    status?: Prisma.EnumRfqStatusWithAggregatesFilter<"Rfq"> | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Rfq"> | Date | string;
};
export type RfqCreateInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateManyInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
};
export type RfqUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RfqUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type RfqListRelationFilter = {
    every?: Prisma.RfqWhereInput;
    some?: Prisma.RfqWhereInput;
    none?: Prisma.RfqWhereInput;
};
export type RfqOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RfqCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    attachmentUrl?: Prisma.SortOrder;
    deadline?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type RfqMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    attachmentUrl?: Prisma.SortOrder;
    deadline?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type RfqMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    createdBy?: Prisma.SortOrder;
    title?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    attachmentUrl?: Prisma.SortOrder;
    deadline?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type RfqScalarRelationFilter = {
    is?: Prisma.RfqWhereInput;
    isNot?: Prisma.RfqWhereInput;
};
export type RfqCreateNestedManyWithoutCreatorInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput> | Prisma.RfqCreateWithoutCreatorInput[] | Prisma.RfqUncheckedCreateWithoutCreatorInput[];
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutCreatorInput | Prisma.RfqCreateOrConnectWithoutCreatorInput[];
    createMany?: Prisma.RfqCreateManyCreatorInputEnvelope;
    connect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
};
export type RfqUncheckedCreateNestedManyWithoutCreatorInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput> | Prisma.RfqCreateWithoutCreatorInput[] | Prisma.RfqUncheckedCreateWithoutCreatorInput[];
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutCreatorInput | Prisma.RfqCreateOrConnectWithoutCreatorInput[];
    createMany?: Prisma.RfqCreateManyCreatorInputEnvelope;
    connect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
};
export type RfqUpdateManyWithoutCreatorNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput> | Prisma.RfqCreateWithoutCreatorInput[] | Prisma.RfqUncheckedCreateWithoutCreatorInput[];
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutCreatorInput | Prisma.RfqCreateOrConnectWithoutCreatorInput[];
    upsert?: Prisma.RfqUpsertWithWhereUniqueWithoutCreatorInput | Prisma.RfqUpsertWithWhereUniqueWithoutCreatorInput[];
    createMany?: Prisma.RfqCreateManyCreatorInputEnvelope;
    set?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    disconnect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    delete?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    connect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    update?: Prisma.RfqUpdateWithWhereUniqueWithoutCreatorInput | Prisma.RfqUpdateWithWhereUniqueWithoutCreatorInput[];
    updateMany?: Prisma.RfqUpdateManyWithWhereWithoutCreatorInput | Prisma.RfqUpdateManyWithWhereWithoutCreatorInput[];
    deleteMany?: Prisma.RfqScalarWhereInput | Prisma.RfqScalarWhereInput[];
};
export type RfqUncheckedUpdateManyWithoutCreatorNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput> | Prisma.RfqCreateWithoutCreatorInput[] | Prisma.RfqUncheckedCreateWithoutCreatorInput[];
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutCreatorInput | Prisma.RfqCreateOrConnectWithoutCreatorInput[];
    upsert?: Prisma.RfqUpsertWithWhereUniqueWithoutCreatorInput | Prisma.RfqUpsertWithWhereUniqueWithoutCreatorInput[];
    createMany?: Prisma.RfqCreateManyCreatorInputEnvelope;
    set?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    disconnect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    delete?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    connect?: Prisma.RfqWhereUniqueInput | Prisma.RfqWhereUniqueInput[];
    update?: Prisma.RfqUpdateWithWhereUniqueWithoutCreatorInput | Prisma.RfqUpdateWithWhereUniqueWithoutCreatorInput[];
    updateMany?: Prisma.RfqUpdateManyWithWhereWithoutCreatorInput | Prisma.RfqUpdateManyWithWhereWithoutCreatorInput[];
    deleteMany?: Prisma.RfqScalarWhereInput | Prisma.RfqScalarWhereInput[];
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type EnumRfqStatusFieldUpdateOperationsInput = {
    set?: $Enums.RfqStatus;
};
export type RfqCreateNestedOneWithoutItemsInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutItemsInput, Prisma.RfqUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutItemsInput;
    connect?: Prisma.RfqWhereUniqueInput;
};
export type RfqUpdateOneRequiredWithoutItemsNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutItemsInput, Prisma.RfqUncheckedCreateWithoutItemsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutItemsInput;
    upsert?: Prisma.RfqUpsertWithoutItemsInput;
    connect?: Prisma.RfqWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqUpdateToOneWithWhereWithoutItemsInput, Prisma.RfqUpdateWithoutItemsInput>, Prisma.RfqUncheckedUpdateWithoutItemsInput>;
};
export type RfqCreateNestedOneWithoutInvitedVendorsInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutInvitedVendorsInput, Prisma.RfqUncheckedCreateWithoutInvitedVendorsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutInvitedVendorsInput;
    connect?: Prisma.RfqWhereUniqueInput;
};
export type RfqUpdateOneRequiredWithoutInvitedVendorsNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutInvitedVendorsInput, Prisma.RfqUncheckedCreateWithoutInvitedVendorsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutInvitedVendorsInput;
    upsert?: Prisma.RfqUpsertWithoutInvitedVendorsInput;
    connect?: Prisma.RfqWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqUpdateToOneWithWhereWithoutInvitedVendorsInput, Prisma.RfqUpdateWithoutInvitedVendorsInput>, Prisma.RfqUncheckedUpdateWithoutInvitedVendorsInput>;
};
export type RfqCreateNestedOneWithoutQuotationsInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutQuotationsInput, Prisma.RfqUncheckedCreateWithoutQuotationsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutQuotationsInput;
    connect?: Prisma.RfqWhereUniqueInput;
};
export type RfqUpdateOneRequiredWithoutQuotationsNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutQuotationsInput, Prisma.RfqUncheckedCreateWithoutQuotationsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutQuotationsInput;
    upsert?: Prisma.RfqUpsertWithoutQuotationsInput;
    connect?: Prisma.RfqWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqUpdateToOneWithWhereWithoutQuotationsInput, Prisma.RfqUpdateWithoutQuotationsInput>, Prisma.RfqUncheckedUpdateWithoutQuotationsInput>;
};
export type RfqCreateNestedOneWithoutApprovalWorkflowsInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedCreateWithoutApprovalWorkflowsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutApprovalWorkflowsInput;
    connect?: Prisma.RfqWhereUniqueInput;
};
export type RfqUpdateOneRequiredWithoutApprovalWorkflowsNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedCreateWithoutApprovalWorkflowsInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutApprovalWorkflowsInput;
    upsert?: Prisma.RfqUpsertWithoutApprovalWorkflowsInput;
    connect?: Prisma.RfqWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqUpdateToOneWithWhereWithoutApprovalWorkflowsInput, Prisma.RfqUpdateWithoutApprovalWorkflowsInput>, Prisma.RfqUncheckedUpdateWithoutApprovalWorkflowsInput>;
};
export type RfqCreateNestedOneWithoutPurchaseOrdersInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedCreateWithoutPurchaseOrdersInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutPurchaseOrdersInput;
    connect?: Prisma.RfqWhereUniqueInput;
};
export type RfqUpdateOneRequiredWithoutPurchaseOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.RfqCreateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedCreateWithoutPurchaseOrdersInput>;
    connectOrCreate?: Prisma.RfqCreateOrConnectWithoutPurchaseOrdersInput;
    upsert?: Prisma.RfqUpsertWithoutPurchaseOrdersInput;
    connect?: Prisma.RfqWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqUpdateToOneWithWhereWithoutPurchaseOrdersInput, Prisma.RfqUpdateWithoutPurchaseOrdersInput>, Prisma.RfqUncheckedUpdateWithoutPurchaseOrdersInput>;
};
export type RfqCreateWithoutCreatorInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutCreatorInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutCreatorInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput>;
};
export type RfqCreateManyCreatorInputEnvelope = {
    data: Prisma.RfqCreateManyCreatorInput | Prisma.RfqCreateManyCreatorInput[];
    skipDuplicates?: boolean;
};
export type RfqUpsertWithWhereUniqueWithoutCreatorInput = {
    where: Prisma.RfqWhereUniqueInput;
    update: Prisma.XOR<Prisma.RfqUpdateWithoutCreatorInput, Prisma.RfqUncheckedUpdateWithoutCreatorInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutCreatorInput, Prisma.RfqUncheckedCreateWithoutCreatorInput>;
};
export type RfqUpdateWithWhereUniqueWithoutCreatorInput = {
    where: Prisma.RfqWhereUniqueInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutCreatorInput, Prisma.RfqUncheckedUpdateWithoutCreatorInput>;
};
export type RfqUpdateManyWithWhereWithoutCreatorInput = {
    where: Prisma.RfqScalarWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateManyMutationInput, Prisma.RfqUncheckedUpdateManyWithoutCreatorInput>;
};
export type RfqScalarWhereInput = {
    AND?: Prisma.RfqScalarWhereInput | Prisma.RfqScalarWhereInput[];
    OR?: Prisma.RfqScalarWhereInput[];
    NOT?: Prisma.RfqScalarWhereInput | Prisma.RfqScalarWhereInput[];
    id?: Prisma.UuidFilter<"Rfq"> | string;
    createdBy?: Prisma.UuidFilter<"Rfq"> | string;
    title?: Prisma.StringFilter<"Rfq"> | string;
    description?: Prisma.StringFilter<"Rfq"> | string;
    attachmentUrl?: Prisma.StringNullableFilter<"Rfq"> | string | null;
    deadline?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
    status?: Prisma.EnumRfqStatusFilter<"Rfq"> | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFilter<"Rfq"> | Date | string;
};
export type RfqCreateWithoutItemsInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutItemsInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutItemsInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutItemsInput, Prisma.RfqUncheckedCreateWithoutItemsInput>;
};
export type RfqUpsertWithoutItemsInput = {
    update: Prisma.XOR<Prisma.RfqUpdateWithoutItemsInput, Prisma.RfqUncheckedUpdateWithoutItemsInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutItemsInput, Prisma.RfqUncheckedCreateWithoutItemsInput>;
    where?: Prisma.RfqWhereInput;
};
export type RfqUpdateToOneWithWhereWithoutItemsInput = {
    where?: Prisma.RfqWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutItemsInput, Prisma.RfqUncheckedUpdateWithoutItemsInput>;
};
export type RfqUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateWithoutInvitedVendorsInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutInvitedVendorsInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutInvitedVendorsInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutInvitedVendorsInput, Prisma.RfqUncheckedCreateWithoutInvitedVendorsInput>;
};
export type RfqUpsertWithoutInvitedVendorsInput = {
    update: Prisma.XOR<Prisma.RfqUpdateWithoutInvitedVendorsInput, Prisma.RfqUncheckedUpdateWithoutInvitedVendorsInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutInvitedVendorsInput, Prisma.RfqUncheckedCreateWithoutInvitedVendorsInput>;
    where?: Prisma.RfqWhereInput;
};
export type RfqUpdateToOneWithWhereWithoutInvitedVendorsInput = {
    where?: Prisma.RfqWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutInvitedVendorsInput, Prisma.RfqUncheckedUpdateWithoutInvitedVendorsInput>;
};
export type RfqUpdateWithoutInvitedVendorsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutInvitedVendorsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateWithoutQuotationsInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutQuotationsInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutQuotationsInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutQuotationsInput, Prisma.RfqUncheckedCreateWithoutQuotationsInput>;
};
export type RfqUpsertWithoutQuotationsInput = {
    update: Prisma.XOR<Prisma.RfqUpdateWithoutQuotationsInput, Prisma.RfqUncheckedUpdateWithoutQuotationsInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutQuotationsInput, Prisma.RfqUncheckedCreateWithoutQuotationsInput>;
    where?: Prisma.RfqWhereInput;
};
export type RfqUpdateToOneWithWhereWithoutQuotationsInput = {
    where?: Prisma.RfqWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutQuotationsInput, Prisma.RfqUncheckedUpdateWithoutQuotationsInput>;
};
export type RfqUpdateWithoutQuotationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutQuotationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateWithoutApprovalWorkflowsInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutApprovalWorkflowsInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutApprovalWorkflowsInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedCreateWithoutApprovalWorkflowsInput>;
};
export type RfqUpsertWithoutApprovalWorkflowsInput = {
    update: Prisma.XOR<Prisma.RfqUpdateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedUpdateWithoutApprovalWorkflowsInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedCreateWithoutApprovalWorkflowsInput>;
    where?: Prisma.RfqWhereInput;
};
export type RfqUpdateToOneWithWhereWithoutApprovalWorkflowsInput = {
    where?: Prisma.RfqWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutApprovalWorkflowsInput, Prisma.RfqUncheckedUpdateWithoutApprovalWorkflowsInput>;
};
export type RfqUpdateWithoutApprovalWorkflowsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutApprovalWorkflowsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateWithoutPurchaseOrdersInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    creator: Prisma.UserCreateNestedOneWithoutRfqsCreatedInput;
    items?: Prisma.RfqItemCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowCreateNestedManyWithoutRfqInput;
};
export type RfqUncheckedCreateWithoutPurchaseOrdersInput = {
    id?: string;
    createdBy: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
    items?: Prisma.RfqItemUncheckedCreateNestedManyWithoutRfqInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutRfqInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput;
};
export type RfqCreateOrConnectWithoutPurchaseOrdersInput = {
    where: Prisma.RfqWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqCreateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedCreateWithoutPurchaseOrdersInput>;
};
export type RfqUpsertWithoutPurchaseOrdersInput = {
    update: Prisma.XOR<Prisma.RfqUpdateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedUpdateWithoutPurchaseOrdersInput>;
    create: Prisma.XOR<Prisma.RfqCreateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedCreateWithoutPurchaseOrdersInput>;
    where?: Prisma.RfqWhereInput;
};
export type RfqUpdateToOneWithWhereWithoutPurchaseOrdersInput = {
    where?: Prisma.RfqWhereInput;
    data: Prisma.XOR<Prisma.RfqUpdateWithoutPurchaseOrdersInput, Prisma.RfqUncheckedUpdateWithoutPurchaseOrdersInput>;
};
export type RfqUpdateWithoutPurchaseOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    creator?: Prisma.UserUpdateOneRequiredWithoutRfqsCreatedNestedInput;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutPurchaseOrdersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    createdBy?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqCreateManyCreatorInput = {
    id?: string;
    title: string;
    description: string;
    attachmentUrl?: string | null;
    deadline: Date | string;
    status?: $Enums.RfqStatus;
    createdAt?: Date | string;
};
export type RfqUpdateWithoutCreatorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateWithoutCreatorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    items?: Prisma.RfqItemUncheckedUpdateManyWithoutRfqNestedInput;
    invitedVendors?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutRfqNestedInput;
    approvalWorkflows?: Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput;
    purchaseOrders?: Prisma.PurchaseOrderUncheckedUpdateManyWithoutRfqNestedInput;
};
export type RfqUncheckedUpdateManyWithoutCreatorInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    title?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    attachmentUrl?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    deadline?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    status?: Prisma.EnumRfqStatusFieldUpdateOperationsInput | $Enums.RfqStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type RfqCountOutputType
 */
export type RfqCountOutputType = {
    items: number;
    invitedVendors: number;
    quotations: number;
    approvalWorkflows: number;
    purchaseOrders: number;
};
export type RfqCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    items?: boolean | RfqCountOutputTypeCountItemsArgs;
    invitedVendors?: boolean | RfqCountOutputTypeCountInvitedVendorsArgs;
    quotations?: boolean | RfqCountOutputTypeCountQuotationsArgs;
    approvalWorkflows?: boolean | RfqCountOutputTypeCountApprovalWorkflowsArgs;
    purchaseOrders?: boolean | RfqCountOutputTypeCountPurchaseOrdersArgs;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqCountOutputType
     */
    select?: Prisma.RfqCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeCountItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqItemWhereInput;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeCountInvitedVendorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqVendorAssignmentWhereInput;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeCountQuotationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuotationWhereInput;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeCountApprovalWorkflowsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApprovalWorkflowWhereInput;
};
/**
 * RfqCountOutputType without action
 */
export type RfqCountOutputTypeCountPurchaseOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PurchaseOrderWhereInput;
};
export type RfqSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdBy?: boolean;
    title?: boolean;
    description?: boolean;
    attachmentUrl?: boolean;
    deadline?: boolean;
    status?: boolean;
    createdAt?: boolean;
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    items?: boolean | Prisma.Rfq$itemsArgs<ExtArgs>;
    invitedVendors?: boolean | Prisma.Rfq$invitedVendorsArgs<ExtArgs>;
    quotations?: boolean | Prisma.Rfq$quotationsArgs<ExtArgs>;
    approvalWorkflows?: boolean | Prisma.Rfq$approvalWorkflowsArgs<ExtArgs>;
    purchaseOrders?: boolean | Prisma.Rfq$purchaseOrdersArgs<ExtArgs>;
    _count?: boolean | Prisma.RfqCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfq"]>;
export type RfqSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdBy?: boolean;
    title?: boolean;
    description?: boolean;
    attachmentUrl?: boolean;
    deadline?: boolean;
    status?: boolean;
    createdAt?: boolean;
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfq"]>;
export type RfqSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    createdBy?: boolean;
    title?: boolean;
    description?: boolean;
    attachmentUrl?: boolean;
    deadline?: boolean;
    status?: boolean;
    createdAt?: boolean;
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfq"]>;
export type RfqSelectScalar = {
    id?: boolean;
    createdBy?: boolean;
    title?: boolean;
    description?: boolean;
    attachmentUrl?: boolean;
    deadline?: boolean;
    status?: boolean;
    createdAt?: boolean;
};
export type RfqOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "createdBy" | "title" | "description" | "attachmentUrl" | "deadline" | "status" | "createdAt", ExtArgs["result"]["rfq"]>;
export type RfqInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    items?: boolean | Prisma.Rfq$itemsArgs<ExtArgs>;
    invitedVendors?: boolean | Prisma.Rfq$invitedVendorsArgs<ExtArgs>;
    quotations?: boolean | Prisma.Rfq$quotationsArgs<ExtArgs>;
    approvalWorkflows?: boolean | Prisma.Rfq$approvalWorkflowsArgs<ExtArgs>;
    purchaseOrders?: boolean | Prisma.Rfq$purchaseOrdersArgs<ExtArgs>;
    _count?: boolean | Prisma.RfqCountOutputTypeDefaultArgs<ExtArgs>;
};
export type RfqIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type RfqIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    creator?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $RfqPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Rfq";
    objects: {
        creator: Prisma.$UserPayload<ExtArgs>;
        items: Prisma.$RfqItemPayload<ExtArgs>[];
        invitedVendors: Prisma.$RfqVendorAssignmentPayload<ExtArgs>[];
        quotations: Prisma.$QuotationPayload<ExtArgs>[];
        approvalWorkflows: Prisma.$ApprovalWorkflowPayload<ExtArgs>[];
        purchaseOrders: Prisma.$PurchaseOrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        createdBy: string;
        title: string;
        description: string;
        attachmentUrl: string | null;
        deadline: Date;
        status: $Enums.RfqStatus;
        createdAt: Date;
    }, ExtArgs["result"]["rfq"]>;
    composites: {};
};
export type RfqGetPayload<S extends boolean | null | undefined | RfqDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RfqPayload, S>;
export type RfqCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RfqFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RfqCountAggregateInputType | true;
};
export interface RfqDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Rfq'];
        meta: {
            name: 'Rfq';
        };
    };
    /**
     * Find zero or one Rfq that matches the filter.
     * @param {RfqFindUniqueArgs} args - Arguments to find a Rfq
     * @example
     * // Get one Rfq
     * const rfq = await prisma.rfq.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RfqFindUniqueArgs>(args: Prisma.SelectSubset<T, RfqFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Rfq that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RfqFindUniqueOrThrowArgs} args - Arguments to find a Rfq
     * @example
     * // Get one Rfq
     * const rfq = await prisma.rfq.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RfqFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RfqFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Rfq that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqFindFirstArgs} args - Arguments to find a Rfq
     * @example
     * // Get one Rfq
     * const rfq = await prisma.rfq.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RfqFindFirstArgs>(args?: Prisma.SelectSubset<T, RfqFindFirstArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Rfq that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqFindFirstOrThrowArgs} args - Arguments to find a Rfq
     * @example
     * // Get one Rfq
     * const rfq = await prisma.rfq.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RfqFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RfqFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Rfqs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Rfqs
     * const rfqs = await prisma.rfq.findMany()
     *
     * // Get first 10 Rfqs
     * const rfqs = await prisma.rfq.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const rfqWithIdOnly = await prisma.rfq.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RfqFindManyArgs>(args?: Prisma.SelectSubset<T, RfqFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Rfq.
     * @param {RfqCreateArgs} args - Arguments to create a Rfq.
     * @example
     * // Create one Rfq
     * const Rfq = await prisma.rfq.create({
     *   data: {
     *     // ... data to create a Rfq
     *   }
     * })
     *
     */
    create<T extends RfqCreateArgs>(args: Prisma.SelectSubset<T, RfqCreateArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Rfqs.
     * @param {RfqCreateManyArgs} args - Arguments to create many Rfqs.
     * @example
     * // Create many Rfqs
     * const rfq = await prisma.rfq.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RfqCreateManyArgs>(args?: Prisma.SelectSubset<T, RfqCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Rfqs and returns the data saved in the database.
     * @param {RfqCreateManyAndReturnArgs} args - Arguments to create many Rfqs.
     * @example
     * // Create many Rfqs
     * const rfq = await prisma.rfq.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Rfqs and only return the `id`
     * const rfqWithIdOnly = await prisma.rfq.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RfqCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RfqCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Rfq.
     * @param {RfqDeleteArgs} args - Arguments to delete one Rfq.
     * @example
     * // Delete one Rfq
     * const Rfq = await prisma.rfq.delete({
     *   where: {
     *     // ... filter to delete one Rfq
     *   }
     * })
     *
     */
    delete<T extends RfqDeleteArgs>(args: Prisma.SelectSubset<T, RfqDeleteArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Rfq.
     * @param {RfqUpdateArgs} args - Arguments to update one Rfq.
     * @example
     * // Update one Rfq
     * const rfq = await prisma.rfq.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RfqUpdateArgs>(args: Prisma.SelectSubset<T, RfqUpdateArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Rfqs.
     * @param {RfqDeleteManyArgs} args - Arguments to filter Rfqs to delete.
     * @example
     * // Delete a few Rfqs
     * const { count } = await prisma.rfq.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RfqDeleteManyArgs>(args?: Prisma.SelectSubset<T, RfqDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rfqs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Rfqs
     * const rfq = await prisma.rfq.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RfqUpdateManyArgs>(args: Prisma.SelectSubset<T, RfqUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Rfqs and returns the data updated in the database.
     * @param {RfqUpdateManyAndReturnArgs} args - Arguments to update many Rfqs.
     * @example
     * // Update many Rfqs
     * const rfq = await prisma.rfq.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Rfqs and only return the `id`
     * const rfqWithIdOnly = await prisma.rfq.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends RfqUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RfqUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Rfq.
     * @param {RfqUpsertArgs} args - Arguments to update or create a Rfq.
     * @example
     * // Update or create a Rfq
     * const rfq = await prisma.rfq.upsert({
     *   create: {
     *     // ... data to create a Rfq
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Rfq we want to update
     *   }
     * })
     */
    upsert<T extends RfqUpsertArgs>(args: Prisma.SelectSubset<T, RfqUpsertArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Rfqs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqCountArgs} args - Arguments to filter Rfqs to count.
     * @example
     * // Count the number of Rfqs
     * const count = await prisma.rfq.count({
     *   where: {
     *     // ... the filter for the Rfqs we want to count
     *   }
     * })
    **/
    count<T extends RfqCountArgs>(args?: Prisma.Subset<T, RfqCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RfqCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Rfq.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RfqAggregateArgs>(args: Prisma.Subset<T, RfqAggregateArgs>): Prisma.PrismaPromise<GetRfqAggregateType<T>>;
    /**
     * Group by Rfq.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends RfqGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RfqGroupByArgs['orderBy'];
    } : {
        orderBy?: RfqGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RfqGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRfqGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Rfq model
     */
    readonly fields: RfqFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Rfq.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RfqClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    creator<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    items<T extends Prisma.Rfq$itemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rfq$itemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invitedVendors<T extends Prisma.Rfq$invitedVendorsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rfq$invitedVendorsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quotations<T extends Prisma.Rfq$quotationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rfq$quotationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuotationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    approvalWorkflows<T extends Prisma.Rfq$approvalWorkflowsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rfq$approvalWorkflowsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    purchaseOrders<T extends Prisma.Rfq$purchaseOrdersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Rfq$purchaseOrdersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PurchaseOrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Rfq model
 */
export interface RfqFieldRefs {
    readonly id: Prisma.FieldRef<"Rfq", 'String'>;
    readonly createdBy: Prisma.FieldRef<"Rfq", 'String'>;
    readonly title: Prisma.FieldRef<"Rfq", 'String'>;
    readonly description: Prisma.FieldRef<"Rfq", 'String'>;
    readonly attachmentUrl: Prisma.FieldRef<"Rfq", 'String'>;
    readonly deadline: Prisma.FieldRef<"Rfq", 'DateTime'>;
    readonly status: Prisma.FieldRef<"Rfq", 'RfqStatus'>;
    readonly createdAt: Prisma.FieldRef<"Rfq", 'DateTime'>;
}
/**
 * Rfq findUnique
 */
export type RfqFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter, which Rfq to fetch.
     */
    where: Prisma.RfqWhereUniqueInput;
};
/**
 * Rfq findUniqueOrThrow
 */
export type RfqFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter, which Rfq to fetch.
     */
    where: Prisma.RfqWhereUniqueInput;
};
/**
 * Rfq findFirst
 */
export type RfqFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter, which Rfq to fetch.
     */
    where?: Prisma.RfqWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rfqs to fetch.
     */
    orderBy?: Prisma.RfqOrderByWithRelationInput | Prisma.RfqOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Rfqs.
     */
    cursor?: Prisma.RfqWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rfqs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rfqs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Rfqs.
     */
    distinct?: Prisma.RfqScalarFieldEnum | Prisma.RfqScalarFieldEnum[];
};
/**
 * Rfq findFirstOrThrow
 */
export type RfqFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter, which Rfq to fetch.
     */
    where?: Prisma.RfqWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rfqs to fetch.
     */
    orderBy?: Prisma.RfqOrderByWithRelationInput | Prisma.RfqOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Rfqs.
     */
    cursor?: Prisma.RfqWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rfqs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rfqs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Rfqs.
     */
    distinct?: Prisma.RfqScalarFieldEnum | Prisma.RfqScalarFieldEnum[];
};
/**
 * Rfq findMany
 */
export type RfqFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter, which Rfqs to fetch.
     */
    where?: Prisma.RfqWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Rfqs to fetch.
     */
    orderBy?: Prisma.RfqOrderByWithRelationInput | Prisma.RfqOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Rfqs.
     */
    cursor?: Prisma.RfqWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Rfqs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Rfqs.
     */
    skip?: number;
    distinct?: Prisma.RfqScalarFieldEnum | Prisma.RfqScalarFieldEnum[];
};
/**
 * Rfq create
 */
export type RfqCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * The data needed to create a Rfq.
     */
    data: Prisma.XOR<Prisma.RfqCreateInput, Prisma.RfqUncheckedCreateInput>;
};
/**
 * Rfq createMany
 */
export type RfqCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Rfqs.
     */
    data: Prisma.RfqCreateManyInput | Prisma.RfqCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Rfq createManyAndReturn
 */
export type RfqCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * The data used to create many Rfqs.
     */
    data: Prisma.RfqCreateManyInput | Prisma.RfqCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Rfq update
 */
export type RfqUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * The data needed to update a Rfq.
     */
    data: Prisma.XOR<Prisma.RfqUpdateInput, Prisma.RfqUncheckedUpdateInput>;
    /**
     * Choose, which Rfq to update.
     */
    where: Prisma.RfqWhereUniqueInput;
};
/**
 * Rfq updateMany
 */
export type RfqUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Rfqs.
     */
    data: Prisma.XOR<Prisma.RfqUpdateManyMutationInput, Prisma.RfqUncheckedUpdateManyInput>;
    /**
     * Filter which Rfqs to update
     */
    where?: Prisma.RfqWhereInput;
    /**
     * Limit how many Rfqs to update.
     */
    limit?: number;
};
/**
 * Rfq updateManyAndReturn
 */
export type RfqUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * The data used to update Rfqs.
     */
    data: Prisma.XOR<Prisma.RfqUpdateManyMutationInput, Prisma.RfqUncheckedUpdateManyInput>;
    /**
     * Filter which Rfqs to update
     */
    where?: Prisma.RfqWhereInput;
    /**
     * Limit how many Rfqs to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Rfq upsert
 */
export type RfqUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * The filter to search for the Rfq to update in case it exists.
     */
    where: Prisma.RfqWhereUniqueInput;
    /**
     * In case the Rfq found by the `where` argument doesn't exist, create a new Rfq with this data.
     */
    create: Prisma.XOR<Prisma.RfqCreateInput, Prisma.RfqUncheckedCreateInput>;
    /**
     * In case the Rfq was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RfqUpdateInput, Prisma.RfqUncheckedUpdateInput>;
};
/**
 * Rfq delete
 */
export type RfqDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
    /**
     * Filter which Rfq to delete.
     */
    where: Prisma.RfqWhereUniqueInput;
};
/**
 * Rfq deleteMany
 */
export type RfqDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Rfqs to delete
     */
    where?: Prisma.RfqWhereInput;
    /**
     * Limit how many Rfqs to delete.
     */
    limit?: number;
};
/**
 * Rfq.items
 */
export type Rfq$itemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqItem
     */
    select?: Prisma.RfqItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqItem
     */
    omit?: Prisma.RfqItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqItemInclude<ExtArgs> | null;
    where?: Prisma.RfqItemWhereInput;
    orderBy?: Prisma.RfqItemOrderByWithRelationInput | Prisma.RfqItemOrderByWithRelationInput[];
    cursor?: Prisma.RfqItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RfqItemScalarFieldEnum | Prisma.RfqItemScalarFieldEnum[];
};
/**
 * Rfq.invitedVendors
 */
export type Rfq$invitedVendorsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqVendorAssignment
     */
    select?: Prisma.RfqVendorAssignmentSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqVendorAssignment
     */
    omit?: Prisma.RfqVendorAssignmentOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqVendorAssignmentInclude<ExtArgs> | null;
    where?: Prisma.RfqVendorAssignmentWhereInput;
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithRelationInput | Prisma.RfqVendorAssignmentOrderByWithRelationInput[];
    cursor?: Prisma.RfqVendorAssignmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RfqVendorAssignmentScalarFieldEnum | Prisma.RfqVendorAssignmentScalarFieldEnum[];
};
/**
 * Rfq.quotations
 */
export type Rfq$quotationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Quotation
     */
    select?: Prisma.QuotationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Quotation
     */
    omit?: Prisma.QuotationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuotationInclude<ExtArgs> | null;
    where?: Prisma.QuotationWhereInput;
    orderBy?: Prisma.QuotationOrderByWithRelationInput | Prisma.QuotationOrderByWithRelationInput[];
    cursor?: Prisma.QuotationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuotationScalarFieldEnum | Prisma.QuotationScalarFieldEnum[];
};
/**
 * Rfq.approvalWorkflows
 */
export type Rfq$approvalWorkflowsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalWorkflow
     */
    select?: Prisma.ApprovalWorkflowSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the ApprovalWorkflow
     */
    omit?: Prisma.ApprovalWorkflowOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ApprovalWorkflowInclude<ExtArgs> | null;
    where?: Prisma.ApprovalWorkflowWhereInput;
    orderBy?: Prisma.ApprovalWorkflowOrderByWithRelationInput | Prisma.ApprovalWorkflowOrderByWithRelationInput[];
    cursor?: Prisma.ApprovalWorkflowWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ApprovalWorkflowScalarFieldEnum | Prisma.ApprovalWorkflowScalarFieldEnum[];
};
/**
 * Rfq.purchaseOrders
 */
export type Rfq$purchaseOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the PurchaseOrder
     */
    select?: Prisma.PurchaseOrderSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the PurchaseOrder
     */
    omit?: Prisma.PurchaseOrderOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.PurchaseOrderInclude<ExtArgs> | null;
    where?: Prisma.PurchaseOrderWhereInput;
    orderBy?: Prisma.PurchaseOrderOrderByWithRelationInput | Prisma.PurchaseOrderOrderByWithRelationInput[];
    cursor?: Prisma.PurchaseOrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PurchaseOrderScalarFieldEnum | Prisma.PurchaseOrderScalarFieldEnum[];
};
/**
 * Rfq without action
 */
export type RfqDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Rfq
     */
    select?: Prisma.RfqSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Rfq
     */
    omit?: Prisma.RfqOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=Rfq.d.ts.map