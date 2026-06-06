import type * as runtime from "@prisma/client/runtime/library";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model ApprovalWorkflow
 *
 */
export type ApprovalWorkflowModel = runtime.Types.Result.DefaultSelection<Prisma.$ApprovalWorkflowPayload>;
export type AggregateApprovalWorkflow = {
    _count: ApprovalWorkflowCountAggregateOutputType | null;
    _min: ApprovalWorkflowMinAggregateOutputType | null;
    _max: ApprovalWorkflowMaxAggregateOutputType | null;
};
export type ApprovalWorkflowMinAggregateOutputType = {
    id: string | null;
    rfqId: string | null;
    selectedQuotationId: string | null;
    reviewedBy: string | null;
    action: $Enums.ApprovalAction | null;
    remarks: string | null;
    createdAt: Date | null;
};
export type ApprovalWorkflowMaxAggregateOutputType = {
    id: string | null;
    rfqId: string | null;
    selectedQuotationId: string | null;
    reviewedBy: string | null;
    action: $Enums.ApprovalAction | null;
    remarks: string | null;
    createdAt: Date | null;
};
export type ApprovalWorkflowCountAggregateOutputType = {
    id: number;
    rfqId: number;
    selectedQuotationId: number;
    reviewedBy: number;
    action: number;
    remarks: number;
    createdAt: number;
    _all: number;
};
export type ApprovalWorkflowMinAggregateInputType = {
    id?: true;
    rfqId?: true;
    selectedQuotationId?: true;
    reviewedBy?: true;
    action?: true;
    remarks?: true;
    createdAt?: true;
};
export type ApprovalWorkflowMaxAggregateInputType = {
    id?: true;
    rfqId?: true;
    selectedQuotationId?: true;
    reviewedBy?: true;
    action?: true;
    remarks?: true;
    createdAt?: true;
};
export type ApprovalWorkflowCountAggregateInputType = {
    id?: true;
    rfqId?: true;
    selectedQuotationId?: true;
    reviewedBy?: true;
    action?: true;
    remarks?: true;
    createdAt?: true;
    _all?: true;
};
export type ApprovalWorkflowAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ApprovalWorkflow to aggregate.
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ApprovalWorkflows to fetch.
     */
    orderBy?: Prisma.ApprovalWorkflowOrderByWithRelationInput | Prisma.ApprovalWorkflowOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.ApprovalWorkflowWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ApprovalWorkflows from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ApprovalWorkflows.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned ApprovalWorkflows
    **/
    _count?: true | ApprovalWorkflowCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: ApprovalWorkflowMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: ApprovalWorkflowMaxAggregateInputType;
};
export type GetApprovalWorkflowAggregateType<T extends ApprovalWorkflowAggregateArgs> = {
    [P in keyof T & keyof AggregateApprovalWorkflow]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateApprovalWorkflow[P]> : Prisma.GetScalarType<T[P], AggregateApprovalWorkflow[P]>;
};
export type ApprovalWorkflowGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ApprovalWorkflowWhereInput;
    orderBy?: Prisma.ApprovalWorkflowOrderByWithAggregationInput | Prisma.ApprovalWorkflowOrderByWithAggregationInput[];
    by: Prisma.ApprovalWorkflowScalarFieldEnum[] | Prisma.ApprovalWorkflowScalarFieldEnum;
    having?: Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ApprovalWorkflowCountAggregateInputType | true;
    _min?: ApprovalWorkflowMinAggregateInputType;
    _max?: ApprovalWorkflowMaxAggregateInputType;
};
export type ApprovalWorkflowGroupByOutputType = {
    id: string;
    rfqId: string;
    selectedQuotationId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt: Date;
    _count: ApprovalWorkflowCountAggregateOutputType | null;
    _min: ApprovalWorkflowMinAggregateOutputType | null;
    _max: ApprovalWorkflowMaxAggregateOutputType | null;
};
type GetApprovalWorkflowGroupByPayload<T extends ApprovalWorkflowGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ApprovalWorkflowGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ApprovalWorkflowGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ApprovalWorkflowGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ApprovalWorkflowGroupByOutputType[P]>;
}>>;
export type ApprovalWorkflowWhereInput = {
    AND?: Prisma.ApprovalWorkflowWhereInput | Prisma.ApprovalWorkflowWhereInput[];
    OR?: Prisma.ApprovalWorkflowWhereInput[];
    NOT?: Prisma.ApprovalWorkflowWhereInput | Prisma.ApprovalWorkflowWhereInput[];
    id?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    rfqId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    selectedQuotationId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    reviewedBy?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    action?: Prisma.EnumApprovalActionFilter<"ApprovalWorkflow"> | $Enums.ApprovalAction;
    remarks?: Prisma.StringFilter<"ApprovalWorkflow"> | string;
    createdAt?: Prisma.DateTimeFilter<"ApprovalWorkflow"> | Date | string;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    quotation?: Prisma.XOR<Prisma.QuotationScalarRelationFilter, Prisma.QuotationWhereInput>;
    manager?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type ApprovalWorkflowOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    selectedQuotationId?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    remarks?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    rfq?: Prisma.RfqOrderByWithRelationInput;
    quotation?: Prisma.QuotationOrderByWithRelationInput;
    manager?: Prisma.UserOrderByWithRelationInput;
};
export type ApprovalWorkflowWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.ApprovalWorkflowWhereInput | Prisma.ApprovalWorkflowWhereInput[];
    OR?: Prisma.ApprovalWorkflowWhereInput[];
    NOT?: Prisma.ApprovalWorkflowWhereInput | Prisma.ApprovalWorkflowWhereInput[];
    rfqId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    selectedQuotationId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    reviewedBy?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    action?: Prisma.EnumApprovalActionFilter<"ApprovalWorkflow"> | $Enums.ApprovalAction;
    remarks?: Prisma.StringFilter<"ApprovalWorkflow"> | string;
    createdAt?: Prisma.DateTimeFilter<"ApprovalWorkflow"> | Date | string;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    quotation?: Prisma.XOR<Prisma.QuotationScalarRelationFilter, Prisma.QuotationWhereInput>;
    manager?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type ApprovalWorkflowOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    selectedQuotationId?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    remarks?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.ApprovalWorkflowCountOrderByAggregateInput;
    _max?: Prisma.ApprovalWorkflowMaxOrderByAggregateInput;
    _min?: Prisma.ApprovalWorkflowMinOrderByAggregateInput;
};
export type ApprovalWorkflowScalarWhereWithAggregatesInput = {
    AND?: Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput | Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput[];
    OR?: Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput[];
    NOT?: Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput | Prisma.ApprovalWorkflowScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"ApprovalWorkflow"> | string;
    rfqId?: Prisma.UuidWithAggregatesFilter<"ApprovalWorkflow"> | string;
    selectedQuotationId?: Prisma.UuidWithAggregatesFilter<"ApprovalWorkflow"> | string;
    reviewedBy?: Prisma.UuidWithAggregatesFilter<"ApprovalWorkflow"> | string;
    action?: Prisma.EnumApprovalActionWithAggregatesFilter<"ApprovalWorkflow"> | $Enums.ApprovalAction;
    remarks?: Prisma.StringWithAggregatesFilter<"ApprovalWorkflow"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"ApprovalWorkflow"> | Date | string;
};
export type ApprovalWorkflowCreateInput = {
    id?: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
    rfq: Prisma.RfqCreateNestedOneWithoutApprovalWorkflowsInput;
    quotation: Prisma.QuotationCreateNestedOneWithoutApprovalWorkflowsInput;
    manager: Prisma.UserCreateNestedOneWithoutApprovalsReviewedInput;
};
export type ApprovalWorkflowUncheckedCreateInput = {
    id?: string;
    rfqId: string;
    selectedQuotationId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rfq?: Prisma.RfqUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
    quotation?: Prisma.QuotationUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
    manager?: Prisma.UserUpdateOneRequiredWithoutApprovalsReviewedNestedInput;
};
export type ApprovalWorkflowUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowCreateManyInput = {
    id?: string;
    rfqId: string;
    selectedQuotationId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowListRelationFilter = {
    every?: Prisma.ApprovalWorkflowWhereInput;
    some?: Prisma.ApprovalWorkflowWhereInput;
    none?: Prisma.ApprovalWorkflowWhereInput;
};
export type ApprovalWorkflowOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type ApprovalWorkflowCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    selectedQuotationId?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    remarks?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ApprovalWorkflowMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    selectedQuotationId?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    remarks?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ApprovalWorkflowMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    selectedQuotationId?: Prisma.SortOrder;
    reviewedBy?: Prisma.SortOrder;
    action?: Prisma.SortOrder;
    remarks?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type ApprovalWorkflowCreateNestedManyWithoutManagerInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput> | Prisma.ApprovalWorkflowCreateWithoutManagerInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyManagerInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUncheckedCreateNestedManyWithoutManagerInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput> | Prisma.ApprovalWorkflowCreateWithoutManagerInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyManagerInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUpdateManyWithoutManagerNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput> | Prisma.ApprovalWorkflowCreateWithoutManagerInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutManagerInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutManagerInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyManagerInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutManagerInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutManagerInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutManagerInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutManagerInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutManagerNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput> | Prisma.ApprovalWorkflowCreateWithoutManagerInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutManagerInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutManagerInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutManagerInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyManagerInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutManagerInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutManagerInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutManagerInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutManagerInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type ApprovalWorkflowCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput> | Prisma.ApprovalWorkflowCreateWithoutRfqInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyRfqInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUncheckedCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput> | Prisma.ApprovalWorkflowCreateWithoutRfqInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyRfqInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput> | Prisma.ApprovalWorkflowCreateWithoutRfqInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutRfqInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyRfqInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutRfqInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutRfqInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput> | Prisma.ApprovalWorkflowCreateWithoutRfqInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutRfqInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyRfqInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutRfqInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutRfqInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type ApprovalWorkflowCreateNestedManyWithoutQuotationInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput> | Prisma.ApprovalWorkflowCreateWithoutQuotationInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyQuotationInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUncheckedCreateNestedManyWithoutQuotationInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput> | Prisma.ApprovalWorkflowCreateWithoutQuotationInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyQuotationInputEnvelope;
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
};
export type ApprovalWorkflowUpdateManyWithoutQuotationNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput> | Prisma.ApprovalWorkflowCreateWithoutQuotationInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutQuotationInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutQuotationInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyQuotationInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutQuotationInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutQuotationInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutQuotationInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutQuotationInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutQuotationNestedInput = {
    create?: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput> | Prisma.ApprovalWorkflowCreateWithoutQuotationInput[] | Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput[];
    connectOrCreate?: Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput | Prisma.ApprovalWorkflowCreateOrConnectWithoutQuotationInput[];
    upsert?: Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutQuotationInput | Prisma.ApprovalWorkflowUpsertWithWhereUniqueWithoutQuotationInput[];
    createMany?: Prisma.ApprovalWorkflowCreateManyQuotationInputEnvelope;
    set?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    disconnect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    delete?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    connect?: Prisma.ApprovalWorkflowWhereUniqueInput | Prisma.ApprovalWorkflowWhereUniqueInput[];
    update?: Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutQuotationInput | Prisma.ApprovalWorkflowUpdateWithWhereUniqueWithoutQuotationInput[];
    updateMany?: Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutQuotationInput | Prisma.ApprovalWorkflowUpdateManyWithWhereWithoutQuotationInput[];
    deleteMany?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
};
export type EnumApprovalActionFieldUpdateOperationsInput = {
    set?: $Enums.ApprovalAction;
};
export type ApprovalWorkflowCreateWithoutManagerInput = {
    id?: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
    rfq: Prisma.RfqCreateNestedOneWithoutApprovalWorkflowsInput;
    quotation: Prisma.QuotationCreateNestedOneWithoutApprovalWorkflowsInput;
};
export type ApprovalWorkflowUncheckedCreateWithoutManagerInput = {
    id?: string;
    rfqId: string;
    selectedQuotationId: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowCreateOrConnectWithoutManagerInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput>;
};
export type ApprovalWorkflowCreateManyManagerInputEnvelope = {
    data: Prisma.ApprovalWorkflowCreateManyManagerInput | Prisma.ApprovalWorkflowCreateManyManagerInput[];
    skipDuplicates?: boolean;
};
export type ApprovalWorkflowUpsertWithWhereUniqueWithoutManagerInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    update: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutManagerInput>;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutManagerInput>;
};
export type ApprovalWorkflowUpdateWithWhereUniqueWithoutManagerInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutManagerInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutManagerInput>;
};
export type ApprovalWorkflowUpdateManyWithWhereWithoutManagerInput = {
    where: Prisma.ApprovalWorkflowScalarWhereInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateManyMutationInput, Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutManagerInput>;
};
export type ApprovalWorkflowScalarWhereInput = {
    AND?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
    OR?: Prisma.ApprovalWorkflowScalarWhereInput[];
    NOT?: Prisma.ApprovalWorkflowScalarWhereInput | Prisma.ApprovalWorkflowScalarWhereInput[];
    id?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    rfqId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    selectedQuotationId?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    reviewedBy?: Prisma.UuidFilter<"ApprovalWorkflow"> | string;
    action?: Prisma.EnumApprovalActionFilter<"ApprovalWorkflow"> | $Enums.ApprovalAction;
    remarks?: Prisma.StringFilter<"ApprovalWorkflow"> | string;
    createdAt?: Prisma.DateTimeFilter<"ApprovalWorkflow"> | Date | string;
};
export type ApprovalWorkflowCreateWithoutRfqInput = {
    id?: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
    quotation: Prisma.QuotationCreateNestedOneWithoutApprovalWorkflowsInput;
    manager: Prisma.UserCreateNestedOneWithoutApprovalsReviewedInput;
};
export type ApprovalWorkflowUncheckedCreateWithoutRfqInput = {
    id?: string;
    selectedQuotationId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowCreateOrConnectWithoutRfqInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput>;
};
export type ApprovalWorkflowCreateManyRfqInputEnvelope = {
    data: Prisma.ApprovalWorkflowCreateManyRfqInput | Prisma.ApprovalWorkflowCreateManyRfqInput[];
    skipDuplicates?: boolean;
};
export type ApprovalWorkflowUpsertWithWhereUniqueWithoutRfqInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    update: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutRfqInput>;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutRfqInput>;
};
export type ApprovalWorkflowUpdateWithWhereUniqueWithoutRfqInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutRfqInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutRfqInput>;
};
export type ApprovalWorkflowUpdateManyWithWhereWithoutRfqInput = {
    where: Prisma.ApprovalWorkflowScalarWhereInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateManyMutationInput, Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutRfqInput>;
};
export type ApprovalWorkflowCreateWithoutQuotationInput = {
    id?: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
    rfq: Prisma.RfqCreateNestedOneWithoutApprovalWorkflowsInput;
    manager: Prisma.UserCreateNestedOneWithoutApprovalsReviewedInput;
};
export type ApprovalWorkflowUncheckedCreateWithoutQuotationInput = {
    id?: string;
    rfqId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowCreateOrConnectWithoutQuotationInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput>;
};
export type ApprovalWorkflowCreateManyQuotationInputEnvelope = {
    data: Prisma.ApprovalWorkflowCreateManyQuotationInput | Prisma.ApprovalWorkflowCreateManyQuotationInput[];
    skipDuplicates?: boolean;
};
export type ApprovalWorkflowUpsertWithWhereUniqueWithoutQuotationInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    update: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutQuotationInput>;
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedCreateWithoutQuotationInput>;
};
export type ApprovalWorkflowUpdateWithWhereUniqueWithoutQuotationInput = {
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateWithoutQuotationInput, Prisma.ApprovalWorkflowUncheckedUpdateWithoutQuotationInput>;
};
export type ApprovalWorkflowUpdateManyWithWhereWithoutQuotationInput = {
    where: Prisma.ApprovalWorkflowScalarWhereInput;
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateManyMutationInput, Prisma.ApprovalWorkflowUncheckedUpdateManyWithoutQuotationInput>;
};
export type ApprovalWorkflowCreateManyManagerInput = {
    id?: string;
    rfqId: string;
    selectedQuotationId: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowUpdateWithoutManagerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rfq?: Prisma.RfqUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
    quotation?: Prisma.QuotationUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
};
export type ApprovalWorkflowUncheckedUpdateWithoutManagerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutManagerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowCreateManyRfqInput = {
    id?: string;
    selectedQuotationId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowUpdateWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    quotation?: Prisma.QuotationUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
    manager?: Prisma.UserUpdateOneRequiredWithoutApprovalsReviewedNestedInput;
};
export type ApprovalWorkflowUncheckedUpdateWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    selectedQuotationId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowCreateManyQuotationInput = {
    id?: string;
    rfqId: string;
    reviewedBy: string;
    action: $Enums.ApprovalAction;
    remarks: string;
    createdAt?: Date | string;
};
export type ApprovalWorkflowUpdateWithoutQuotationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    rfq?: Prisma.RfqUpdateOneRequiredWithoutApprovalWorkflowsNestedInput;
    manager?: Prisma.UserUpdateOneRequiredWithoutApprovalsReviewedNestedInput;
};
export type ApprovalWorkflowUncheckedUpdateWithoutQuotationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowUncheckedUpdateManyWithoutQuotationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    reviewedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    action?: Prisma.EnumApprovalActionFieldUpdateOperationsInput | $Enums.ApprovalAction;
    remarks?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ApprovalWorkflowSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    selectedQuotationId?: boolean;
    reviewedBy?: boolean;
    action?: boolean;
    remarks?: boolean;
    createdAt?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["approvalWorkflow"]>;
export type ApprovalWorkflowSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    selectedQuotationId?: boolean;
    reviewedBy?: boolean;
    action?: boolean;
    remarks?: boolean;
    createdAt?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["approvalWorkflow"]>;
export type ApprovalWorkflowSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    selectedQuotationId?: boolean;
    reviewedBy?: boolean;
    action?: boolean;
    remarks?: boolean;
    createdAt?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["approvalWorkflow"]>;
export type ApprovalWorkflowSelectScalar = {
    id?: boolean;
    rfqId?: boolean;
    selectedQuotationId?: boolean;
    reviewedBy?: boolean;
    action?: boolean;
    remarks?: boolean;
    createdAt?: boolean;
};
export type ApprovalWorkflowOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "rfqId" | "selectedQuotationId" | "reviewedBy" | "action" | "remarks" | "createdAt", ExtArgs["result"]["approvalWorkflow"]>;
export type ApprovalWorkflowInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ApprovalWorkflowIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type ApprovalWorkflowIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotation?: boolean | Prisma.QuotationDefaultArgs<ExtArgs>;
    manager?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $ApprovalWorkflowPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "ApprovalWorkflow";
    objects: {
        rfq: Prisma.$RfqPayload<ExtArgs>;
        quotation: Prisma.$QuotationPayload<ExtArgs>;
        manager: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        rfqId: string;
        selectedQuotationId: string;
        reviewedBy: string;
        action: $Enums.ApprovalAction;
        remarks: string;
        createdAt: Date;
    }, ExtArgs["result"]["approvalWorkflow"]>;
    composites: {};
};
export type ApprovalWorkflowGetPayload<S extends boolean | null | undefined | ApprovalWorkflowDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload, S>;
export type ApprovalWorkflowCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<ApprovalWorkflowFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ApprovalWorkflowCountAggregateInputType | true;
};
export interface ApprovalWorkflowDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['ApprovalWorkflow'];
        meta: {
            name: 'ApprovalWorkflow';
        };
    };
    /**
     * Find zero or one ApprovalWorkflow that matches the filter.
     * @param {ApprovalWorkflowFindUniqueArgs} args - Arguments to find a ApprovalWorkflow
     * @example
     * // Get one ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends ApprovalWorkflowFindUniqueArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowFindUniqueArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one ApprovalWorkflow that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {ApprovalWorkflowFindUniqueOrThrowArgs} args - Arguments to find a ApprovalWorkflow
     * @example
     * // Get one ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends ApprovalWorkflowFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ApprovalWorkflow that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowFindFirstArgs} args - Arguments to find a ApprovalWorkflow
     * @example
     * // Get one ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends ApprovalWorkflowFindFirstArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowFindFirstArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first ApprovalWorkflow that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowFindFirstOrThrowArgs} args - Arguments to find a ApprovalWorkflow
     * @example
     * // Get one ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends ApprovalWorkflowFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more ApprovalWorkflows that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all ApprovalWorkflows
     * const approvalWorkflows = await prisma.approvalWorkflow.findMany()
     *
     * // Get first 10 ApprovalWorkflows
     * const approvalWorkflows = await prisma.approvalWorkflow.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const approvalWorkflowWithIdOnly = await prisma.approvalWorkflow.findMany({ select: { id: true } })
     *
     */
    findMany<T extends ApprovalWorkflowFindManyArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a ApprovalWorkflow.
     * @param {ApprovalWorkflowCreateArgs} args - Arguments to create a ApprovalWorkflow.
     * @example
     * // Create one ApprovalWorkflow
     * const ApprovalWorkflow = await prisma.approvalWorkflow.create({
     *   data: {
     *     // ... data to create a ApprovalWorkflow
     *   }
     * })
     *
     */
    create<T extends ApprovalWorkflowCreateArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowCreateArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many ApprovalWorkflows.
     * @param {ApprovalWorkflowCreateManyArgs} args - Arguments to create many ApprovalWorkflows.
     * @example
     * // Create many ApprovalWorkflows
     * const approvalWorkflow = await prisma.approvalWorkflow.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends ApprovalWorkflowCreateManyArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many ApprovalWorkflows and returns the data saved in the database.
     * @param {ApprovalWorkflowCreateManyAndReturnArgs} args - Arguments to create many ApprovalWorkflows.
     * @example
     * // Create many ApprovalWorkflows
     * const approvalWorkflow = await prisma.approvalWorkflow.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many ApprovalWorkflows and only return the `id`
     * const approvalWorkflowWithIdOnly = await prisma.approvalWorkflow.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends ApprovalWorkflowCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a ApprovalWorkflow.
     * @param {ApprovalWorkflowDeleteArgs} args - Arguments to delete one ApprovalWorkflow.
     * @example
     * // Delete one ApprovalWorkflow
     * const ApprovalWorkflow = await prisma.approvalWorkflow.delete({
     *   where: {
     *     // ... filter to delete one ApprovalWorkflow
     *   }
     * })
     *
     */
    delete<T extends ApprovalWorkflowDeleteArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowDeleteArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one ApprovalWorkflow.
     * @param {ApprovalWorkflowUpdateArgs} args - Arguments to update one ApprovalWorkflow.
     * @example
     * // Update one ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends ApprovalWorkflowUpdateArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowUpdateArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more ApprovalWorkflows.
     * @param {ApprovalWorkflowDeleteManyArgs} args - Arguments to filter ApprovalWorkflows to delete.
     * @example
     * // Delete a few ApprovalWorkflows
     * const { count } = await prisma.approvalWorkflow.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends ApprovalWorkflowDeleteManyArgs>(args?: Prisma.SelectSubset<T, ApprovalWorkflowDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ApprovalWorkflows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many ApprovalWorkflows
     * const approvalWorkflow = await prisma.approvalWorkflow.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends ApprovalWorkflowUpdateManyArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more ApprovalWorkflows and returns the data updated in the database.
     * @param {ApprovalWorkflowUpdateManyAndReturnArgs} args - Arguments to update many ApprovalWorkflows.
     * @example
     * // Update many ApprovalWorkflows
     * const approvalWorkflow = await prisma.approvalWorkflow.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more ApprovalWorkflows and only return the `id`
     * const approvalWorkflowWithIdOnly = await prisma.approvalWorkflow.updateManyAndReturn({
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
    updateManyAndReturn<T extends ApprovalWorkflowUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one ApprovalWorkflow.
     * @param {ApprovalWorkflowUpsertArgs} args - Arguments to update or create a ApprovalWorkflow.
     * @example
     * // Update or create a ApprovalWorkflow
     * const approvalWorkflow = await prisma.approvalWorkflow.upsert({
     *   create: {
     *     // ... data to create a ApprovalWorkflow
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the ApprovalWorkflow we want to update
     *   }
     * })
     */
    upsert<T extends ApprovalWorkflowUpsertArgs>(args: Prisma.SelectSubset<T, ApprovalWorkflowUpsertArgs<ExtArgs>>): Prisma.Prisma__ApprovalWorkflowClient<runtime.Types.Result.GetResult<Prisma.$ApprovalWorkflowPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of ApprovalWorkflows.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowCountArgs} args - Arguments to filter ApprovalWorkflows to count.
     * @example
     * // Count the number of ApprovalWorkflows
     * const count = await prisma.approvalWorkflow.count({
     *   where: {
     *     // ... the filter for the ApprovalWorkflows we want to count
     *   }
     * })
    **/
    count<T extends ApprovalWorkflowCountArgs>(args?: Prisma.Subset<T, ApprovalWorkflowCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ApprovalWorkflowCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a ApprovalWorkflow.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends ApprovalWorkflowAggregateArgs>(args: Prisma.Subset<T, ApprovalWorkflowAggregateArgs>): Prisma.PrismaPromise<GetApprovalWorkflowAggregateType<T>>;
    /**
     * Group by ApprovalWorkflow.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {ApprovalWorkflowGroupByArgs} args - Group by arguments.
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
    groupBy<T extends ApprovalWorkflowGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: ApprovalWorkflowGroupByArgs['orderBy'];
    } : {
        orderBy?: ApprovalWorkflowGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, ApprovalWorkflowGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetApprovalWorkflowGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the ApprovalWorkflow model
     */
    readonly fields: ApprovalWorkflowFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for ApprovalWorkflow.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__ApprovalWorkflowClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rfq<T extends Prisma.RfqDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RfqDefaultArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    quotation<T extends Prisma.QuotationDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.QuotationDefaultArgs<ExtArgs>>): Prisma.Prisma__QuotationClient<runtime.Types.Result.GetResult<Prisma.$QuotationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    manager<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the ApprovalWorkflow model
 */
export interface ApprovalWorkflowFieldRefs {
    readonly id: Prisma.FieldRef<"ApprovalWorkflow", 'String'>;
    readonly rfqId: Prisma.FieldRef<"ApprovalWorkflow", 'String'>;
    readonly selectedQuotationId: Prisma.FieldRef<"ApprovalWorkflow", 'String'>;
    readonly reviewedBy: Prisma.FieldRef<"ApprovalWorkflow", 'String'>;
    readonly action: Prisma.FieldRef<"ApprovalWorkflow", 'ApprovalAction'>;
    readonly remarks: Prisma.FieldRef<"ApprovalWorkflow", 'String'>;
    readonly createdAt: Prisma.FieldRef<"ApprovalWorkflow", 'DateTime'>;
}
/**
 * ApprovalWorkflow findUnique
 */
export type ApprovalWorkflowFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ApprovalWorkflow to fetch.
     */
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
};
/**
 * ApprovalWorkflow findUniqueOrThrow
 */
export type ApprovalWorkflowFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ApprovalWorkflow to fetch.
     */
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
};
/**
 * ApprovalWorkflow findFirst
 */
export type ApprovalWorkflowFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ApprovalWorkflow to fetch.
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ApprovalWorkflows to fetch.
     */
    orderBy?: Prisma.ApprovalWorkflowOrderByWithRelationInput | Prisma.ApprovalWorkflowOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ApprovalWorkflows.
     */
    cursor?: Prisma.ApprovalWorkflowWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ApprovalWorkflows from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ApprovalWorkflows.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ApprovalWorkflows.
     */
    distinct?: Prisma.ApprovalWorkflowScalarFieldEnum | Prisma.ApprovalWorkflowScalarFieldEnum[];
};
/**
 * ApprovalWorkflow findFirstOrThrow
 */
export type ApprovalWorkflowFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ApprovalWorkflow to fetch.
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ApprovalWorkflows to fetch.
     */
    orderBy?: Prisma.ApprovalWorkflowOrderByWithRelationInput | Prisma.ApprovalWorkflowOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for ApprovalWorkflows.
     */
    cursor?: Prisma.ApprovalWorkflowWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ApprovalWorkflows from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ApprovalWorkflows.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of ApprovalWorkflows.
     */
    distinct?: Prisma.ApprovalWorkflowScalarFieldEnum | Prisma.ApprovalWorkflowScalarFieldEnum[];
};
/**
 * ApprovalWorkflow findMany
 */
export type ApprovalWorkflowFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which ApprovalWorkflows to fetch.
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of ApprovalWorkflows to fetch.
     */
    orderBy?: Prisma.ApprovalWorkflowOrderByWithRelationInput | Prisma.ApprovalWorkflowOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing ApprovalWorkflows.
     */
    cursor?: Prisma.ApprovalWorkflowWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` ApprovalWorkflows from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` ApprovalWorkflows.
     */
    skip?: number;
    distinct?: Prisma.ApprovalWorkflowScalarFieldEnum | Prisma.ApprovalWorkflowScalarFieldEnum[];
};
/**
 * ApprovalWorkflow create
 */
export type ApprovalWorkflowCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a ApprovalWorkflow.
     */
    data: Prisma.XOR<Prisma.ApprovalWorkflowCreateInput, Prisma.ApprovalWorkflowUncheckedCreateInput>;
};
/**
 * ApprovalWorkflow createMany
 */
export type ApprovalWorkflowCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many ApprovalWorkflows.
     */
    data: Prisma.ApprovalWorkflowCreateManyInput | Prisma.ApprovalWorkflowCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * ApprovalWorkflow createManyAndReturn
 */
export type ApprovalWorkflowCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalWorkflow
     */
    select?: Prisma.ApprovalWorkflowSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ApprovalWorkflow
     */
    omit?: Prisma.ApprovalWorkflowOmit<ExtArgs> | null;
    /**
     * The data used to create many ApprovalWorkflows.
     */
    data: Prisma.ApprovalWorkflowCreateManyInput | Prisma.ApprovalWorkflowCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ApprovalWorkflowIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * ApprovalWorkflow update
 */
export type ApprovalWorkflowUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a ApprovalWorkflow.
     */
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateInput, Prisma.ApprovalWorkflowUncheckedUpdateInput>;
    /**
     * Choose, which ApprovalWorkflow to update.
     */
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
};
/**
 * ApprovalWorkflow updateMany
 */
export type ApprovalWorkflowUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update ApprovalWorkflows.
     */
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateManyMutationInput, Prisma.ApprovalWorkflowUncheckedUpdateManyInput>;
    /**
     * Filter which ApprovalWorkflows to update
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * Limit how many ApprovalWorkflows to update.
     */
    limit?: number;
};
/**
 * ApprovalWorkflow updateManyAndReturn
 */
export type ApprovalWorkflowUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the ApprovalWorkflow
     */
    select?: Prisma.ApprovalWorkflowSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the ApprovalWorkflow
     */
    omit?: Prisma.ApprovalWorkflowOmit<ExtArgs> | null;
    /**
     * The data used to update ApprovalWorkflows.
     */
    data: Prisma.XOR<Prisma.ApprovalWorkflowUpdateManyMutationInput, Prisma.ApprovalWorkflowUncheckedUpdateManyInput>;
    /**
     * Filter which ApprovalWorkflows to update
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * Limit how many ApprovalWorkflows to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ApprovalWorkflowIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * ApprovalWorkflow upsert
 */
export type ApprovalWorkflowUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the ApprovalWorkflow to update in case it exists.
     */
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
    /**
     * In case the ApprovalWorkflow found by the `where` argument doesn't exist, create a new ApprovalWorkflow with this data.
     */
    create: Prisma.XOR<Prisma.ApprovalWorkflowCreateInput, Prisma.ApprovalWorkflowUncheckedCreateInput>;
    /**
     * In case the ApprovalWorkflow was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.ApprovalWorkflowUpdateInput, Prisma.ApprovalWorkflowUncheckedUpdateInput>;
};
/**
 * ApprovalWorkflow delete
 */
export type ApprovalWorkflowDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which ApprovalWorkflow to delete.
     */
    where: Prisma.ApprovalWorkflowWhereUniqueInput;
};
/**
 * ApprovalWorkflow deleteMany
 */
export type ApprovalWorkflowDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which ApprovalWorkflows to delete
     */
    where?: Prisma.ApprovalWorkflowWhereInput;
    /**
     * Limit how many ApprovalWorkflows to delete.
     */
    limit?: number;
};
/**
 * ApprovalWorkflow without action
 */
export type ApprovalWorkflowDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=ApprovalWorkflow.d.ts.map