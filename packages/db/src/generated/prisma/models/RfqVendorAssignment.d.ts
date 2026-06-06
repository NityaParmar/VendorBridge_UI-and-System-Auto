import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model RfqVendorAssignment
 *
 */
export type RfqVendorAssignmentModel = runtime.Types.Result.DefaultSelection<Prisma.$RfqVendorAssignmentPayload>;
export type AggregateRfqVendorAssignment = {
    _count: RfqVendorAssignmentCountAggregateOutputType | null;
    _min: RfqVendorAssignmentMinAggregateOutputType | null;
    _max: RfqVendorAssignmentMaxAggregateOutputType | null;
};
export type RfqVendorAssignmentMinAggregateOutputType = {
    rfqId: string | null;
    vendorId: string | null;
};
export type RfqVendorAssignmentMaxAggregateOutputType = {
    rfqId: string | null;
    vendorId: string | null;
};
export type RfqVendorAssignmentCountAggregateOutputType = {
    rfqId: number;
    vendorId: number;
    _all: number;
};
export type RfqVendorAssignmentMinAggregateInputType = {
    rfqId?: true;
    vendorId?: true;
};
export type RfqVendorAssignmentMaxAggregateInputType = {
    rfqId?: true;
    vendorId?: true;
};
export type RfqVendorAssignmentCountAggregateInputType = {
    rfqId?: true;
    vendorId?: true;
    _all?: true;
};
export type RfqVendorAssignmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RfqVendorAssignment to aggregate.
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqVendorAssignments to fetch.
     */
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithRelationInput | Prisma.RfqVendorAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RfqVendorAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqVendorAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqVendorAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RfqVendorAssignments
    **/
    _count?: true | RfqVendorAssignmentCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RfqVendorAssignmentMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RfqVendorAssignmentMaxAggregateInputType;
};
export type GetRfqVendorAssignmentAggregateType<T extends RfqVendorAssignmentAggregateArgs> = {
    [P in keyof T & keyof AggregateRfqVendorAssignment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRfqVendorAssignment[P]> : Prisma.GetScalarType<T[P], AggregateRfqVendorAssignment[P]>;
};
export type RfqVendorAssignmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqVendorAssignmentWhereInput;
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithAggregationInput | Prisma.RfqVendorAssignmentOrderByWithAggregationInput[];
    by: Prisma.RfqVendorAssignmentScalarFieldEnum[] | Prisma.RfqVendorAssignmentScalarFieldEnum;
    having?: Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RfqVendorAssignmentCountAggregateInputType | true;
    _min?: RfqVendorAssignmentMinAggregateInputType;
    _max?: RfqVendorAssignmentMaxAggregateInputType;
};
export type RfqVendorAssignmentGroupByOutputType = {
    rfqId: string;
    vendorId: string;
    _count: RfqVendorAssignmentCountAggregateOutputType | null;
    _min: RfqVendorAssignmentMinAggregateOutputType | null;
    _max: RfqVendorAssignmentMaxAggregateOutputType | null;
};
type GetRfqVendorAssignmentGroupByPayload<T extends RfqVendorAssignmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RfqVendorAssignmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RfqVendorAssignmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RfqVendorAssignmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RfqVendorAssignmentGroupByOutputType[P]>;
}>>;
export type RfqVendorAssignmentWhereInput = {
    AND?: Prisma.RfqVendorAssignmentWhereInput | Prisma.RfqVendorAssignmentWhereInput[];
    OR?: Prisma.RfqVendorAssignmentWhereInput[];
    NOT?: Prisma.RfqVendorAssignmentWhereInput | Prisma.RfqVendorAssignmentWhereInput[];
    rfqId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
    vendorId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    vendor?: Prisma.XOR<Prisma.VendorScalarRelationFilter, Prisma.VendorWhereInput>;
};
export type RfqVendorAssignmentOrderByWithRelationInput = {
    rfqId?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
    rfq?: Prisma.RfqOrderByWithRelationInput;
    vendor?: Prisma.VendorOrderByWithRelationInput;
};
export type RfqVendorAssignmentWhereUniqueInput = Prisma.AtLeast<{
    rfqId_vendorId?: Prisma.RfqVendorAssignmentRfqIdVendorIdCompoundUniqueInput;
    AND?: Prisma.RfqVendorAssignmentWhereInput | Prisma.RfqVendorAssignmentWhereInput[];
    OR?: Prisma.RfqVendorAssignmentWhereInput[];
    NOT?: Prisma.RfqVendorAssignmentWhereInput | Prisma.RfqVendorAssignmentWhereInput[];
    rfqId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
    vendorId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    vendor?: Prisma.XOR<Prisma.VendorScalarRelationFilter, Prisma.VendorWhereInput>;
}, "rfqId_vendorId">;
export type RfqVendorAssignmentOrderByWithAggregationInput = {
    rfqId?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
    _count?: Prisma.RfqVendorAssignmentCountOrderByAggregateInput;
    _max?: Prisma.RfqVendorAssignmentMaxOrderByAggregateInput;
    _min?: Prisma.RfqVendorAssignmentMinOrderByAggregateInput;
};
export type RfqVendorAssignmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput | Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput | Prisma.RfqVendorAssignmentScalarWhereWithAggregatesInput[];
    rfqId?: Prisma.UuidWithAggregatesFilter<"RfqVendorAssignment"> | string;
    vendorId?: Prisma.UuidWithAggregatesFilter<"RfqVendorAssignment"> | string;
};
export type RfqVendorAssignmentCreateInput = {
    rfq: Prisma.RfqCreateNestedOneWithoutInvitedVendorsInput;
    vendor: Prisma.VendorCreateNestedOneWithoutRfqInvitationsInput;
};
export type RfqVendorAssignmentUncheckedCreateInput = {
    rfqId: string;
    vendorId: string;
};
export type RfqVendorAssignmentUpdateInput = {
    rfq?: Prisma.RfqUpdateOneRequiredWithoutInvitedVendorsNestedInput;
    vendor?: Prisma.VendorUpdateOneRequiredWithoutRfqInvitationsNestedInput;
};
export type RfqVendorAssignmentUncheckedUpdateInput = {
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    vendorId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentCreateManyInput = {
    rfqId: string;
    vendorId: string;
};
export type RfqVendorAssignmentUpdateManyMutationInput = {};
export type RfqVendorAssignmentUncheckedUpdateManyInput = {
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    vendorId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentListRelationFilter = {
    every?: Prisma.RfqVendorAssignmentWhereInput;
    some?: Prisma.RfqVendorAssignmentWhereInput;
    none?: Prisma.RfqVendorAssignmentWhereInput;
};
export type RfqVendorAssignmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RfqVendorAssignmentRfqIdVendorIdCompoundUniqueInput = {
    rfqId: string;
    vendorId: string;
};
export type RfqVendorAssignmentCountOrderByAggregateInput = {
    rfqId?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
};
export type RfqVendorAssignmentMaxOrderByAggregateInput = {
    rfqId?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
};
export type RfqVendorAssignmentMinOrderByAggregateInput = {
    rfqId?: Prisma.SortOrder;
    vendorId?: Prisma.SortOrder;
};
export type RfqVendorAssignmentCreateNestedManyWithoutVendorInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput> | Prisma.RfqVendorAssignmentCreateWithoutVendorInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyVendorInputEnvelope;
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
};
export type RfqVendorAssignmentUncheckedCreateNestedManyWithoutVendorInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput> | Prisma.RfqVendorAssignmentCreateWithoutVendorInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyVendorInputEnvelope;
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
};
export type RfqVendorAssignmentUpdateManyWithoutVendorNestedInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput> | Prisma.RfqVendorAssignmentCreateWithoutVendorInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput[];
    upsert?: Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutVendorInput | Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutVendorInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyVendorInputEnvelope;
    set?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    disconnect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    delete?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    update?: Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutVendorInput | Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutVendorInput[];
    updateMany?: Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutVendorInput | Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutVendorInput[];
    deleteMany?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
};
export type RfqVendorAssignmentUncheckedUpdateManyWithoutVendorNestedInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput> | Prisma.RfqVendorAssignmentCreateWithoutVendorInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutVendorInput[];
    upsert?: Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutVendorInput | Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutVendorInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyVendorInputEnvelope;
    set?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    disconnect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    delete?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    update?: Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutVendorInput | Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutVendorInput[];
    updateMany?: Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutVendorInput | Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutVendorInput[];
    deleteMany?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
};
export type RfqVendorAssignmentCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput> | Prisma.RfqVendorAssignmentCreateWithoutRfqInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyRfqInputEnvelope;
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
};
export type RfqVendorAssignmentUncheckedCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput> | Prisma.RfqVendorAssignmentCreateWithoutRfqInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyRfqInputEnvelope;
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
};
export type RfqVendorAssignmentUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput> | Prisma.RfqVendorAssignmentCreateWithoutRfqInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutRfqInput | Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyRfqInputEnvelope;
    set?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    disconnect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    delete?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    update?: Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutRfqInput | Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutRfqInput | Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
};
export type RfqVendorAssignmentUncheckedUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput> | Prisma.RfqVendorAssignmentCreateWithoutRfqInput[] | Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput | Prisma.RfqVendorAssignmentCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutRfqInput | Prisma.RfqVendorAssignmentUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.RfqVendorAssignmentCreateManyRfqInputEnvelope;
    set?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    disconnect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    delete?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    connect?: Prisma.RfqVendorAssignmentWhereUniqueInput | Prisma.RfqVendorAssignmentWhereUniqueInput[];
    update?: Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutRfqInput | Prisma.RfqVendorAssignmentUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutRfqInput | Prisma.RfqVendorAssignmentUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
};
export type RfqVendorAssignmentCreateWithoutVendorInput = {
    rfq: Prisma.RfqCreateNestedOneWithoutInvitedVendorsInput;
};
export type RfqVendorAssignmentUncheckedCreateWithoutVendorInput = {
    rfqId: string;
};
export type RfqVendorAssignmentCreateOrConnectWithoutVendorInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput>;
};
export type RfqVendorAssignmentCreateManyVendorInputEnvelope = {
    data: Prisma.RfqVendorAssignmentCreateManyVendorInput | Prisma.RfqVendorAssignmentCreateManyVendorInput[];
    skipDuplicates?: boolean;
};
export type RfqVendorAssignmentUpsertWithWhereUniqueWithoutVendorInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedUpdateWithoutVendorInput>;
    create: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutVendorInput>;
};
export type RfqVendorAssignmentUpdateWithWhereUniqueWithoutVendorInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateWithoutVendorInput, Prisma.RfqVendorAssignmentUncheckedUpdateWithoutVendorInput>;
};
export type RfqVendorAssignmentUpdateManyWithWhereWithoutVendorInput = {
    where: Prisma.RfqVendorAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateManyMutationInput, Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutVendorInput>;
};
export type RfqVendorAssignmentScalarWhereInput = {
    AND?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
    OR?: Prisma.RfqVendorAssignmentScalarWhereInput[];
    NOT?: Prisma.RfqVendorAssignmentScalarWhereInput | Prisma.RfqVendorAssignmentScalarWhereInput[];
    rfqId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
    vendorId?: Prisma.UuidFilter<"RfqVendorAssignment"> | string;
};
export type RfqVendorAssignmentCreateWithoutRfqInput = {
    vendor: Prisma.VendorCreateNestedOneWithoutRfqInvitationsInput;
};
export type RfqVendorAssignmentUncheckedCreateWithoutRfqInput = {
    vendorId: string;
};
export type RfqVendorAssignmentCreateOrConnectWithoutRfqInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput>;
};
export type RfqVendorAssignmentCreateManyRfqInputEnvelope = {
    data: Prisma.RfqVendorAssignmentCreateManyRfqInput | Prisma.RfqVendorAssignmentCreateManyRfqInput[];
    skipDuplicates?: boolean;
};
export type RfqVendorAssignmentUpsertWithWhereUniqueWithoutRfqInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedUpdateWithoutRfqInput>;
    create: Prisma.XOR<Prisma.RfqVendorAssignmentCreateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedCreateWithoutRfqInput>;
};
export type RfqVendorAssignmentUpdateWithWhereUniqueWithoutRfqInput = {
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateWithoutRfqInput, Prisma.RfqVendorAssignmentUncheckedUpdateWithoutRfqInput>;
};
export type RfqVendorAssignmentUpdateManyWithWhereWithoutRfqInput = {
    where: Prisma.RfqVendorAssignmentScalarWhereInput;
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateManyMutationInput, Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutRfqInput>;
};
export type RfqVendorAssignmentCreateManyVendorInput = {
    rfqId: string;
};
export type RfqVendorAssignmentUpdateWithoutVendorInput = {
    rfq?: Prisma.RfqUpdateOneRequiredWithoutInvitedVendorsNestedInput;
};
export type RfqVendorAssignmentUncheckedUpdateWithoutVendorInput = {
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentUncheckedUpdateManyWithoutVendorInput = {
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentCreateManyRfqInput = {
    vendorId: string;
};
export type RfqVendorAssignmentUpdateWithoutRfqInput = {
    vendor?: Prisma.VendorUpdateOneRequiredWithoutRfqInvitationsNestedInput;
};
export type RfqVendorAssignmentUncheckedUpdateWithoutRfqInput = {
    vendorId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentUncheckedUpdateManyWithoutRfqInput = {
    vendorId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type RfqVendorAssignmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rfqId?: boolean;
    vendorId?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqVendorAssignment"]>;
export type RfqVendorAssignmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rfqId?: boolean;
    vendorId?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqVendorAssignment"]>;
export type RfqVendorAssignmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    rfqId?: boolean;
    vendorId?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqVendorAssignment"]>;
export type RfqVendorAssignmentSelectScalar = {
    rfqId?: boolean;
    vendorId?: boolean;
};
export type RfqVendorAssignmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"rfqId" | "vendorId", ExtArgs["result"]["rfqVendorAssignment"]>;
export type RfqVendorAssignmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
};
export type RfqVendorAssignmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
};
export type RfqVendorAssignmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    vendor?: boolean | Prisma.VendorDefaultArgs<ExtArgs>;
};
export type $RfqVendorAssignmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RfqVendorAssignment";
    objects: {
        rfq: Prisma.$RfqPayload<ExtArgs>;
        vendor: Prisma.$VendorPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        rfqId: string;
        vendorId: string;
    }, ExtArgs["result"]["rfqVendorAssignment"]>;
    composites: {};
};
export type RfqVendorAssignmentGetPayload<S extends boolean | null | undefined | RfqVendorAssignmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload, S>;
export type RfqVendorAssignmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RfqVendorAssignmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RfqVendorAssignmentCountAggregateInputType | true;
};
export interface RfqVendorAssignmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RfqVendorAssignment'];
        meta: {
            name: 'RfqVendorAssignment';
        };
    };
    /**
     * Find zero or one RfqVendorAssignment that matches the filter.
     * @param {RfqVendorAssignmentFindUniqueArgs} args - Arguments to find a RfqVendorAssignment
     * @example
     * // Get one RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RfqVendorAssignmentFindUniqueArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one RfqVendorAssignment that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RfqVendorAssignmentFindUniqueOrThrowArgs} args - Arguments to find a RfqVendorAssignment
     * @example
     * // Get one RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RfqVendorAssignmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RfqVendorAssignment that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentFindFirstArgs} args - Arguments to find a RfqVendorAssignment
     * @example
     * // Get one RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RfqVendorAssignmentFindFirstArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RfqVendorAssignment that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentFindFirstOrThrowArgs} args - Arguments to find a RfqVendorAssignment
     * @example
     * // Get one RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RfqVendorAssignmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more RfqVendorAssignments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RfqVendorAssignments
     * const rfqVendorAssignments = await prisma.rfqVendorAssignment.findMany()
     *
     * // Get first 10 RfqVendorAssignments
     * const rfqVendorAssignments = await prisma.rfqVendorAssignment.findMany({ take: 10 })
     *
     * // Only select the `rfqId`
     * const rfqVendorAssignmentWithRfqIdOnly = await prisma.rfqVendorAssignment.findMany({ select: { rfqId: true } })
     *
     */
    findMany<T extends RfqVendorAssignmentFindManyArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a RfqVendorAssignment.
     * @param {RfqVendorAssignmentCreateArgs} args - Arguments to create a RfqVendorAssignment.
     * @example
     * // Create one RfqVendorAssignment
     * const RfqVendorAssignment = await prisma.rfqVendorAssignment.create({
     *   data: {
     *     // ... data to create a RfqVendorAssignment
     *   }
     * })
     *
     */
    create<T extends RfqVendorAssignmentCreateArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentCreateArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many RfqVendorAssignments.
     * @param {RfqVendorAssignmentCreateManyArgs} args - Arguments to create many RfqVendorAssignments.
     * @example
     * // Create many RfqVendorAssignments
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RfqVendorAssignmentCreateManyArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many RfqVendorAssignments and returns the data saved in the database.
     * @param {RfqVendorAssignmentCreateManyAndReturnArgs} args - Arguments to create many RfqVendorAssignments.
     * @example
     * // Create many RfqVendorAssignments
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many RfqVendorAssignments and only return the `rfqId`
     * const rfqVendorAssignmentWithRfqIdOnly = await prisma.rfqVendorAssignment.createManyAndReturn({
     *   select: { rfqId: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RfqVendorAssignmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a RfqVendorAssignment.
     * @param {RfqVendorAssignmentDeleteArgs} args - Arguments to delete one RfqVendorAssignment.
     * @example
     * // Delete one RfqVendorAssignment
     * const RfqVendorAssignment = await prisma.rfqVendorAssignment.delete({
     *   where: {
     *     // ... filter to delete one RfqVendorAssignment
     *   }
     * })
     *
     */
    delete<T extends RfqVendorAssignmentDeleteArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentDeleteArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one RfqVendorAssignment.
     * @param {RfqVendorAssignmentUpdateArgs} args - Arguments to update one RfqVendorAssignment.
     * @example
     * // Update one RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RfqVendorAssignmentUpdateArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentUpdateArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more RfqVendorAssignments.
     * @param {RfqVendorAssignmentDeleteManyArgs} args - Arguments to filter RfqVendorAssignments to delete.
     * @example
     * // Delete a few RfqVendorAssignments
     * const { count } = await prisma.rfqVendorAssignment.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RfqVendorAssignmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, RfqVendorAssignmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RfqVendorAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RfqVendorAssignments
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RfqVendorAssignmentUpdateManyArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RfqVendorAssignments and returns the data updated in the database.
     * @param {RfqVendorAssignmentUpdateManyAndReturnArgs} args - Arguments to update many RfqVendorAssignments.
     * @example
     * // Update many RfqVendorAssignments
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more RfqVendorAssignments and only return the `rfqId`
     * const rfqVendorAssignmentWithRfqIdOnly = await prisma.rfqVendorAssignment.updateManyAndReturn({
     *   select: { rfqId: true },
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
    updateManyAndReturn<T extends RfqVendorAssignmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one RfqVendorAssignment.
     * @param {RfqVendorAssignmentUpsertArgs} args - Arguments to update or create a RfqVendorAssignment.
     * @example
     * // Update or create a RfqVendorAssignment
     * const rfqVendorAssignment = await prisma.rfqVendorAssignment.upsert({
     *   create: {
     *     // ... data to create a RfqVendorAssignment
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RfqVendorAssignment we want to update
     *   }
     * })
     */
    upsert<T extends RfqVendorAssignmentUpsertArgs>(args: Prisma.SelectSubset<T, RfqVendorAssignmentUpsertArgs<ExtArgs>>): Prisma.Prisma__RfqVendorAssignmentClient<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of RfqVendorAssignments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentCountArgs} args - Arguments to filter RfqVendorAssignments to count.
     * @example
     * // Count the number of RfqVendorAssignments
     * const count = await prisma.rfqVendorAssignment.count({
     *   where: {
     *     // ... the filter for the RfqVendorAssignments we want to count
     *   }
     * })
    **/
    count<T extends RfqVendorAssignmentCountArgs>(args?: Prisma.Subset<T, RfqVendorAssignmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RfqVendorAssignmentCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a RfqVendorAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RfqVendorAssignmentAggregateArgs>(args: Prisma.Subset<T, RfqVendorAssignmentAggregateArgs>): Prisma.PrismaPromise<GetRfqVendorAssignmentAggregateType<T>>;
    /**
     * Group by RfqVendorAssignment.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqVendorAssignmentGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RfqVendorAssignmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RfqVendorAssignmentGroupByArgs['orderBy'];
    } : {
        orderBy?: RfqVendorAssignmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RfqVendorAssignmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRfqVendorAssignmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RfqVendorAssignment model
     */
    readonly fields: RfqVendorAssignmentFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for RfqVendorAssignment.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RfqVendorAssignmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rfq<T extends Prisma.RfqDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RfqDefaultArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    vendor<T extends Prisma.VendorDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VendorDefaultArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the RfqVendorAssignment model
 */
export interface RfqVendorAssignmentFieldRefs {
    readonly rfqId: Prisma.FieldRef<"RfqVendorAssignment", 'String'>;
    readonly vendorId: Prisma.FieldRef<"RfqVendorAssignment", 'String'>;
}
/**
 * RfqVendorAssignment findUnique
 */
export type RfqVendorAssignmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqVendorAssignment to fetch.
     */
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
};
/**
 * RfqVendorAssignment findUniqueOrThrow
 */
export type RfqVendorAssignmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqVendorAssignment to fetch.
     */
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
};
/**
 * RfqVendorAssignment findFirst
 */
export type RfqVendorAssignmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqVendorAssignment to fetch.
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqVendorAssignments to fetch.
     */
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithRelationInput | Prisma.RfqVendorAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RfqVendorAssignments.
     */
    cursor?: Prisma.RfqVendorAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqVendorAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqVendorAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RfqVendorAssignments.
     */
    distinct?: Prisma.RfqVendorAssignmentScalarFieldEnum | Prisma.RfqVendorAssignmentScalarFieldEnum[];
};
/**
 * RfqVendorAssignment findFirstOrThrow
 */
export type RfqVendorAssignmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqVendorAssignment to fetch.
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqVendorAssignments to fetch.
     */
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithRelationInput | Prisma.RfqVendorAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RfqVendorAssignments.
     */
    cursor?: Prisma.RfqVendorAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqVendorAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqVendorAssignments.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RfqVendorAssignments.
     */
    distinct?: Prisma.RfqVendorAssignmentScalarFieldEnum | Prisma.RfqVendorAssignmentScalarFieldEnum[];
};
/**
 * RfqVendorAssignment findMany
 */
export type RfqVendorAssignmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqVendorAssignments to fetch.
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqVendorAssignments to fetch.
     */
    orderBy?: Prisma.RfqVendorAssignmentOrderByWithRelationInput | Prisma.RfqVendorAssignmentOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RfqVendorAssignments.
     */
    cursor?: Prisma.RfqVendorAssignmentWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqVendorAssignments from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqVendorAssignments.
     */
    skip?: number;
    distinct?: Prisma.RfqVendorAssignmentScalarFieldEnum | Prisma.RfqVendorAssignmentScalarFieldEnum[];
};
/**
 * RfqVendorAssignment create
 */
export type RfqVendorAssignmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a RfqVendorAssignment.
     */
    data: Prisma.XOR<Prisma.RfqVendorAssignmentCreateInput, Prisma.RfqVendorAssignmentUncheckedCreateInput>;
};
/**
 * RfqVendorAssignment createMany
 */
export type RfqVendorAssignmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many RfqVendorAssignments.
     */
    data: Prisma.RfqVendorAssignmentCreateManyInput | Prisma.RfqVendorAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * RfqVendorAssignment createManyAndReturn
 */
export type RfqVendorAssignmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqVendorAssignment
     */
    select?: Prisma.RfqVendorAssignmentSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqVendorAssignment
     */
    omit?: Prisma.RfqVendorAssignmentOmit<ExtArgs> | null;
    /**
     * The data used to create many RfqVendorAssignments.
     */
    data: Prisma.RfqVendorAssignmentCreateManyInput | Prisma.RfqVendorAssignmentCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqVendorAssignmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * RfqVendorAssignment update
 */
export type RfqVendorAssignmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a RfqVendorAssignment.
     */
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateInput, Prisma.RfqVendorAssignmentUncheckedUpdateInput>;
    /**
     * Choose, which RfqVendorAssignment to update.
     */
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
};
/**
 * RfqVendorAssignment updateMany
 */
export type RfqVendorAssignmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update RfqVendorAssignments.
     */
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateManyMutationInput, Prisma.RfqVendorAssignmentUncheckedUpdateManyInput>;
    /**
     * Filter which RfqVendorAssignments to update
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * Limit how many RfqVendorAssignments to update.
     */
    limit?: number;
};
/**
 * RfqVendorAssignment updateManyAndReturn
 */
export type RfqVendorAssignmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqVendorAssignment
     */
    select?: Prisma.RfqVendorAssignmentSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqVendorAssignment
     */
    omit?: Prisma.RfqVendorAssignmentOmit<ExtArgs> | null;
    /**
     * The data used to update RfqVendorAssignments.
     */
    data: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateManyMutationInput, Prisma.RfqVendorAssignmentUncheckedUpdateManyInput>;
    /**
     * Filter which RfqVendorAssignments to update
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * Limit how many RfqVendorAssignments to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqVendorAssignmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * RfqVendorAssignment upsert
 */
export type RfqVendorAssignmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the RfqVendorAssignment to update in case it exists.
     */
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
    /**
     * In case the RfqVendorAssignment found by the `where` argument doesn't exist, create a new RfqVendorAssignment with this data.
     */
    create: Prisma.XOR<Prisma.RfqVendorAssignmentCreateInput, Prisma.RfqVendorAssignmentUncheckedCreateInput>;
    /**
     * In case the RfqVendorAssignment was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RfqVendorAssignmentUpdateInput, Prisma.RfqVendorAssignmentUncheckedUpdateInput>;
};
/**
 * RfqVendorAssignment delete
 */
export type RfqVendorAssignmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which RfqVendorAssignment to delete.
     */
    where: Prisma.RfqVendorAssignmentWhereUniqueInput;
};
/**
 * RfqVendorAssignment deleteMany
 */
export type RfqVendorAssignmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RfqVendorAssignments to delete
     */
    where?: Prisma.RfqVendorAssignmentWhereInput;
    /**
     * Limit how many RfqVendorAssignments to delete.
     */
    limit?: number;
};
/**
 * RfqVendorAssignment without action
 */
export type RfqVendorAssignmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=RfqVendorAssignment.d.ts.map