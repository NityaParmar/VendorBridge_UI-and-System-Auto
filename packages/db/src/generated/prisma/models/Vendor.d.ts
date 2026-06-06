import type * as runtime from "@prisma/client/runtime/library";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Vendor
 *
 */
export type VendorModel = runtime.Types.Result.DefaultSelection<Prisma.$VendorPayload>;
export type AggregateVendor = {
    _count: VendorCountAggregateOutputType | null;
    _avg: VendorAvgAggregateOutputType | null;
    _sum: VendorSumAggregateOutputType | null;
    _min: VendorMinAggregateOutputType | null;
    _max: VendorMaxAggregateOutputType | null;
};
export type VendorAvgAggregateOutputType = {
    rating: runtime.Decimal | null;
};
export type VendorSumAggregateOutputType = {
    rating: runtime.Decimal | null;
};
export type VendorMinAggregateOutputType = {
    id: string | null;
    userId: string | null;
    companyName: string | null;
    gstNumber: string | null;
    contactPhone: string | null;
    category: string | null;
    status: $Enums.VendorStatus | null;
    rating: runtime.Decimal | null;
};
export type VendorMaxAggregateOutputType = {
    id: string | null;
    userId: string | null;
    companyName: string | null;
    gstNumber: string | null;
    contactPhone: string | null;
    category: string | null;
    status: $Enums.VendorStatus | null;
    rating: runtime.Decimal | null;
};
export type VendorCountAggregateOutputType = {
    id: number;
    userId: number;
    companyName: number;
    gstNumber: number;
    contactPhone: number;
    category: number;
    status: number;
    rating: number;
    _all: number;
};
export type VendorAvgAggregateInputType = {
    rating?: true;
};
export type VendorSumAggregateInputType = {
    rating?: true;
};
export type VendorMinAggregateInputType = {
    id?: true;
    userId?: true;
    companyName?: true;
    gstNumber?: true;
    contactPhone?: true;
    category?: true;
    status?: true;
    rating?: true;
};
export type VendorMaxAggregateInputType = {
    id?: true;
    userId?: true;
    companyName?: true;
    gstNumber?: true;
    contactPhone?: true;
    category?: true;
    status?: true;
    rating?: true;
};
export type VendorCountAggregateInputType = {
    id?: true;
    userId?: true;
    companyName?: true;
    gstNumber?: true;
    contactPhone?: true;
    category?: true;
    status?: true;
    rating?: true;
    _all?: true;
};
export type VendorAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Vendor to aggregate.
     */
    where?: Prisma.VendorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Vendors to fetch.
     */
    orderBy?: Prisma.VendorOrderByWithRelationInput | Prisma.VendorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.VendorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Vendors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Vendors
    **/
    _count?: true | VendorCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: VendorAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: VendorSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: VendorMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: VendorMaxAggregateInputType;
};
export type GetVendorAggregateType<T extends VendorAggregateArgs> = {
    [P in keyof T & keyof AggregateVendor]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateVendor[P]> : Prisma.GetScalarType<T[P], AggregateVendor[P]>;
};
export type VendorGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.VendorWhereInput;
    orderBy?: Prisma.VendorOrderByWithAggregationInput | Prisma.VendorOrderByWithAggregationInput[];
    by: Prisma.VendorScalarFieldEnum[] | Prisma.VendorScalarFieldEnum;
    having?: Prisma.VendorScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: VendorCountAggregateInputType | true;
    _avg?: VendorAvgAggregateInputType;
    _sum?: VendorSumAggregateInputType;
    _min?: VendorMinAggregateInputType;
    _max?: VendorMaxAggregateInputType;
};
export type VendorGroupByOutputType = {
    id: string;
    userId: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status: $Enums.VendorStatus;
    rating: runtime.Decimal;
    _count: VendorCountAggregateOutputType | null;
    _avg: VendorAvgAggregateOutputType | null;
    _sum: VendorSumAggregateOutputType | null;
    _min: VendorMinAggregateOutputType | null;
    _max: VendorMaxAggregateOutputType | null;
};
type GetVendorGroupByPayload<T extends VendorGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<VendorGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof VendorGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], VendorGroupByOutputType[P]> : Prisma.GetScalarType<T[P], VendorGroupByOutputType[P]>;
}>>;
export type VendorWhereInput = {
    AND?: Prisma.VendorWhereInput | Prisma.VendorWhereInput[];
    OR?: Prisma.VendorWhereInput[];
    NOT?: Prisma.VendorWhereInput | Prisma.VendorWhereInput[];
    id?: Prisma.UuidFilter<"Vendor"> | string;
    userId?: Prisma.UuidFilter<"Vendor"> | string;
    companyName?: Prisma.StringFilter<"Vendor"> | string;
    gstNumber?: Prisma.StringFilter<"Vendor"> | string;
    contactPhone?: Prisma.StringFilter<"Vendor"> | string;
    category?: Prisma.StringFilter<"Vendor"> | string;
    status?: Prisma.EnumVendorStatusFilter<"Vendor"> | $Enums.VendorStatus;
    rating?: Prisma.DecimalFilter<"Vendor"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    rfqInvitations?: Prisma.RfqVendorAssignmentListRelationFilter;
    quotations?: Prisma.QuotationListRelationFilter;
};
export type VendorOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    companyName?: Prisma.SortOrder;
    gstNumber?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    user?: Prisma.UserOrderByWithRelationInput;
    rfqInvitations?: Prisma.RfqVendorAssignmentOrderByRelationAggregateInput;
    quotations?: Prisma.QuotationOrderByRelationAggregateInput;
};
export type VendorWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    gstNumber?: string;
    AND?: Prisma.VendorWhereInput | Prisma.VendorWhereInput[];
    OR?: Prisma.VendorWhereInput[];
    NOT?: Prisma.VendorWhereInput | Prisma.VendorWhereInput[];
    userId?: Prisma.UuidFilter<"Vendor"> | string;
    companyName?: Prisma.StringFilter<"Vendor"> | string;
    contactPhone?: Prisma.StringFilter<"Vendor"> | string;
    category?: Prisma.StringFilter<"Vendor"> | string;
    status?: Prisma.EnumVendorStatusFilter<"Vendor"> | $Enums.VendorStatus;
    rating?: Prisma.DecimalFilter<"Vendor"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    rfqInvitations?: Prisma.RfqVendorAssignmentListRelationFilter;
    quotations?: Prisma.QuotationListRelationFilter;
}, "id" | "gstNumber">;
export type VendorOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    companyName?: Prisma.SortOrder;
    gstNumber?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
    _count?: Prisma.VendorCountOrderByAggregateInput;
    _avg?: Prisma.VendorAvgOrderByAggregateInput;
    _max?: Prisma.VendorMaxOrderByAggregateInput;
    _min?: Prisma.VendorMinOrderByAggregateInput;
    _sum?: Prisma.VendorSumOrderByAggregateInput;
};
export type VendorScalarWhereWithAggregatesInput = {
    AND?: Prisma.VendorScalarWhereWithAggregatesInput | Prisma.VendorScalarWhereWithAggregatesInput[];
    OR?: Prisma.VendorScalarWhereWithAggregatesInput[];
    NOT?: Prisma.VendorScalarWhereWithAggregatesInput | Prisma.VendorScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"Vendor"> | string;
    userId?: Prisma.UuidWithAggregatesFilter<"Vendor"> | string;
    companyName?: Prisma.StringWithAggregatesFilter<"Vendor"> | string;
    gstNumber?: Prisma.StringWithAggregatesFilter<"Vendor"> | string;
    contactPhone?: Prisma.StringWithAggregatesFilter<"Vendor"> | string;
    category?: Prisma.StringWithAggregatesFilter<"Vendor"> | string;
    status?: Prisma.EnumVendorStatusWithAggregatesFilter<"Vendor"> | $Enums.VendorStatus;
    rating?: Prisma.DecimalWithAggregatesFilter<"Vendor"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorCreateInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    user: Prisma.UserCreateNestedOneWithoutVendorsInput;
    rfqInvitations?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutVendorInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutVendorInput;
};
export type VendorUncheckedCreateInput = {
    id?: string;
    userId: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutVendorInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutVendorInput;
};
export type VendorUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVendorsNestedInput;
    rfqInvitations?: Prisma.RfqVendorAssignmentUpdateManyWithoutVendorNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutVendorNestedInput;
};
export type VendorUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutVendorNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutVendorNestedInput;
};
export type VendorCreateManyInput = {
    id?: string;
    userId: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorListRelationFilter = {
    every?: Prisma.VendorWhereInput;
    some?: Prisma.VendorWhereInput;
    none?: Prisma.VendorWhereInput;
};
export type VendorOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type VendorCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    companyName?: Prisma.SortOrder;
    gstNumber?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type VendorAvgOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type VendorMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    companyName?: Prisma.SortOrder;
    gstNumber?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type VendorMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    companyName?: Prisma.SortOrder;
    gstNumber?: Prisma.SortOrder;
    contactPhone?: Prisma.SortOrder;
    category?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    rating?: Prisma.SortOrder;
};
export type VendorSumOrderByAggregateInput = {
    rating?: Prisma.SortOrder;
};
export type VendorScalarRelationFilter = {
    is?: Prisma.VendorWhereInput;
    isNot?: Prisma.VendorWhereInput;
};
export type VendorCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput> | Prisma.VendorCreateWithoutUserInput[] | Prisma.VendorUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutUserInput | Prisma.VendorCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.VendorCreateManyUserInputEnvelope;
    connect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
};
export type VendorUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput> | Prisma.VendorCreateWithoutUserInput[] | Prisma.VendorUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutUserInput | Prisma.VendorCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.VendorCreateManyUserInputEnvelope;
    connect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
};
export type VendorUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput> | Prisma.VendorCreateWithoutUserInput[] | Prisma.VendorUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutUserInput | Prisma.VendorCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.VendorUpsertWithWhereUniqueWithoutUserInput | Prisma.VendorUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.VendorCreateManyUserInputEnvelope;
    set?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    disconnect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    delete?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    connect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    update?: Prisma.VendorUpdateWithWhereUniqueWithoutUserInput | Prisma.VendorUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.VendorUpdateManyWithWhereWithoutUserInput | Prisma.VendorUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.VendorScalarWhereInput | Prisma.VendorScalarWhereInput[];
};
export type VendorUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput> | Prisma.VendorCreateWithoutUserInput[] | Prisma.VendorUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutUserInput | Prisma.VendorCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.VendorUpsertWithWhereUniqueWithoutUserInput | Prisma.VendorUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.VendorCreateManyUserInputEnvelope;
    set?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    disconnect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    delete?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    connect?: Prisma.VendorWhereUniqueInput | Prisma.VendorWhereUniqueInput[];
    update?: Prisma.VendorUpdateWithWhereUniqueWithoutUserInput | Prisma.VendorUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.VendorUpdateManyWithWhereWithoutUserInput | Prisma.VendorUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.VendorScalarWhereInput | Prisma.VendorScalarWhereInput[];
};
export type EnumVendorStatusFieldUpdateOperationsInput = {
    set?: $Enums.VendorStatus;
};
export type DecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorCreateNestedOneWithoutRfqInvitationsInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutRfqInvitationsInput, Prisma.VendorUncheckedCreateWithoutRfqInvitationsInput>;
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutRfqInvitationsInput;
    connect?: Prisma.VendorWhereUniqueInput;
};
export type VendorUpdateOneRequiredWithoutRfqInvitationsNestedInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutRfqInvitationsInput, Prisma.VendorUncheckedCreateWithoutRfqInvitationsInput>;
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutRfqInvitationsInput;
    upsert?: Prisma.VendorUpsertWithoutRfqInvitationsInput;
    connect?: Prisma.VendorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VendorUpdateToOneWithWhereWithoutRfqInvitationsInput, Prisma.VendorUpdateWithoutRfqInvitationsInput>, Prisma.VendorUncheckedUpdateWithoutRfqInvitationsInput>;
};
export type VendorCreateNestedOneWithoutQuotationsInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutQuotationsInput, Prisma.VendorUncheckedCreateWithoutQuotationsInput>;
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutQuotationsInput;
    connect?: Prisma.VendorWhereUniqueInput;
};
export type VendorUpdateOneRequiredWithoutQuotationsNestedInput = {
    create?: Prisma.XOR<Prisma.VendorCreateWithoutQuotationsInput, Prisma.VendorUncheckedCreateWithoutQuotationsInput>;
    connectOrCreate?: Prisma.VendorCreateOrConnectWithoutQuotationsInput;
    upsert?: Prisma.VendorUpsertWithoutQuotationsInput;
    connect?: Prisma.VendorWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.VendorUpdateToOneWithWhereWithoutQuotationsInput, Prisma.VendorUpdateWithoutQuotationsInput>, Prisma.VendorUncheckedUpdateWithoutQuotationsInput>;
};
export type VendorCreateWithoutUserInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutVendorInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutVendorInput;
};
export type VendorUncheckedCreateWithoutUserInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutVendorInput;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutVendorInput;
};
export type VendorCreateOrConnectWithoutUserInput = {
    where: Prisma.VendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput>;
};
export type VendorCreateManyUserInputEnvelope = {
    data: Prisma.VendorCreateManyUserInput | Prisma.VendorCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type VendorUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.VendorWhereUniqueInput;
    update: Prisma.XOR<Prisma.VendorUpdateWithoutUserInput, Prisma.VendorUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.VendorCreateWithoutUserInput, Prisma.VendorUncheckedCreateWithoutUserInput>;
};
export type VendorUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.VendorWhereUniqueInput;
    data: Prisma.XOR<Prisma.VendorUpdateWithoutUserInput, Prisma.VendorUncheckedUpdateWithoutUserInput>;
};
export type VendorUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.VendorScalarWhereInput;
    data: Prisma.XOR<Prisma.VendorUpdateManyMutationInput, Prisma.VendorUncheckedUpdateManyWithoutUserInput>;
};
export type VendorScalarWhereInput = {
    AND?: Prisma.VendorScalarWhereInput | Prisma.VendorScalarWhereInput[];
    OR?: Prisma.VendorScalarWhereInput[];
    NOT?: Prisma.VendorScalarWhereInput | Prisma.VendorScalarWhereInput[];
    id?: Prisma.UuidFilter<"Vendor"> | string;
    userId?: Prisma.UuidFilter<"Vendor"> | string;
    companyName?: Prisma.StringFilter<"Vendor"> | string;
    gstNumber?: Prisma.StringFilter<"Vendor"> | string;
    contactPhone?: Prisma.StringFilter<"Vendor"> | string;
    category?: Prisma.StringFilter<"Vendor"> | string;
    status?: Prisma.EnumVendorStatusFilter<"Vendor"> | $Enums.VendorStatus;
    rating?: Prisma.DecimalFilter<"Vendor"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorCreateWithoutRfqInvitationsInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    user: Prisma.UserCreateNestedOneWithoutVendorsInput;
    quotations?: Prisma.QuotationCreateNestedManyWithoutVendorInput;
};
export type VendorUncheckedCreateWithoutRfqInvitationsInput = {
    id?: string;
    userId: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    quotations?: Prisma.QuotationUncheckedCreateNestedManyWithoutVendorInput;
};
export type VendorCreateOrConnectWithoutRfqInvitationsInput = {
    where: Prisma.VendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.VendorCreateWithoutRfqInvitationsInput, Prisma.VendorUncheckedCreateWithoutRfqInvitationsInput>;
};
export type VendorUpsertWithoutRfqInvitationsInput = {
    update: Prisma.XOR<Prisma.VendorUpdateWithoutRfqInvitationsInput, Prisma.VendorUncheckedUpdateWithoutRfqInvitationsInput>;
    create: Prisma.XOR<Prisma.VendorCreateWithoutRfqInvitationsInput, Prisma.VendorUncheckedCreateWithoutRfqInvitationsInput>;
    where?: Prisma.VendorWhereInput;
};
export type VendorUpdateToOneWithWhereWithoutRfqInvitationsInput = {
    where?: Prisma.VendorWhereInput;
    data: Prisma.XOR<Prisma.VendorUpdateWithoutRfqInvitationsInput, Prisma.VendorUncheckedUpdateWithoutRfqInvitationsInput>;
};
export type VendorUpdateWithoutRfqInvitationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVendorsNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutVendorNestedInput;
};
export type VendorUncheckedUpdateWithoutRfqInvitationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutVendorNestedInput;
};
export type VendorCreateWithoutQuotationsInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    user: Prisma.UserCreateNestedOneWithoutVendorsInput;
    rfqInvitations?: Prisma.RfqVendorAssignmentCreateNestedManyWithoutVendorInput;
};
export type VendorUncheckedCreateWithoutQuotationsInput = {
    id?: string;
    userId: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedCreateNestedManyWithoutVendorInput;
};
export type VendorCreateOrConnectWithoutQuotationsInput = {
    where: Prisma.VendorWhereUniqueInput;
    create: Prisma.XOR<Prisma.VendorCreateWithoutQuotationsInput, Prisma.VendorUncheckedCreateWithoutQuotationsInput>;
};
export type VendorUpsertWithoutQuotationsInput = {
    update: Prisma.XOR<Prisma.VendorUpdateWithoutQuotationsInput, Prisma.VendorUncheckedUpdateWithoutQuotationsInput>;
    create: Prisma.XOR<Prisma.VendorCreateWithoutQuotationsInput, Prisma.VendorUncheckedCreateWithoutQuotationsInput>;
    where?: Prisma.VendorWhereInput;
};
export type VendorUpdateToOneWithWhereWithoutQuotationsInput = {
    where?: Prisma.VendorWhereInput;
    data: Prisma.XOR<Prisma.VendorUpdateWithoutQuotationsInput, Prisma.VendorUncheckedUpdateWithoutQuotationsInput>;
};
export type VendorUpdateWithoutQuotationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    user?: Prisma.UserUpdateOneRequiredWithoutVendorsNestedInput;
    rfqInvitations?: Prisma.RfqVendorAssignmentUpdateManyWithoutVendorNestedInput;
};
export type VendorUncheckedUpdateWithoutQuotationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutVendorNestedInput;
};
export type VendorCreateManyUserInput = {
    id?: string;
    companyName: string;
    gstNumber: string;
    contactPhone: string;
    category: string;
    status?: $Enums.VendorStatus;
    rating?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type VendorUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUpdateManyWithoutVendorNestedInput;
    quotations?: Prisma.QuotationUpdateManyWithoutVendorNestedInput;
};
export type VendorUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    rfqInvitations?: Prisma.RfqVendorAssignmentUncheckedUpdateManyWithoutVendorNestedInput;
    quotations?: Prisma.QuotationUncheckedUpdateManyWithoutVendorNestedInput;
};
export type VendorUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyName?: Prisma.StringFieldUpdateOperationsInput | string;
    gstNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    contactPhone?: Prisma.StringFieldUpdateOperationsInput | string;
    category?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.EnumVendorStatusFieldUpdateOperationsInput | $Enums.VendorStatus;
    rating?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
/**
 * Count Type VendorCountOutputType
 */
export type VendorCountOutputType = {
    rfqInvitations: number;
    quotations: number;
};
export type VendorCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfqInvitations?: boolean | VendorCountOutputTypeCountRfqInvitationsArgs;
    quotations?: boolean | VendorCountOutputTypeCountQuotationsArgs;
};
/**
 * VendorCountOutputType without action
 */
export type VendorCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the VendorCountOutputType
     */
    select?: Prisma.VendorCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * VendorCountOutputType without action
 */
export type VendorCountOutputTypeCountRfqInvitationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqVendorAssignmentWhereInput;
};
/**
 * VendorCountOutputType without action
 */
export type VendorCountOutputTypeCountQuotationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuotationWhereInput;
};
export type VendorSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    companyName?: boolean;
    gstNumber?: boolean;
    contactPhone?: boolean;
    category?: boolean;
    status?: boolean;
    rating?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    rfqInvitations?: boolean | Prisma.Vendor$rfqInvitationsArgs<ExtArgs>;
    quotations?: boolean | Prisma.Vendor$quotationsArgs<ExtArgs>;
    _count?: boolean | Prisma.VendorCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vendor"]>;
export type VendorSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    companyName?: boolean;
    gstNumber?: boolean;
    contactPhone?: boolean;
    category?: boolean;
    status?: boolean;
    rating?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vendor"]>;
export type VendorSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    userId?: boolean;
    companyName?: boolean;
    gstNumber?: boolean;
    contactPhone?: boolean;
    category?: boolean;
    status?: boolean;
    rating?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["vendor"]>;
export type VendorSelectScalar = {
    id?: boolean;
    userId?: boolean;
    companyName?: boolean;
    gstNumber?: boolean;
    contactPhone?: boolean;
    category?: boolean;
    status?: boolean;
    rating?: boolean;
};
export type VendorOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "userId" | "companyName" | "gstNumber" | "contactPhone" | "category" | "status" | "rating", ExtArgs["result"]["vendor"]>;
export type VendorInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    rfqInvitations?: boolean | Prisma.Vendor$rfqInvitationsArgs<ExtArgs>;
    quotations?: boolean | Prisma.Vendor$quotationsArgs<ExtArgs>;
    _count?: boolean | Prisma.VendorCountOutputTypeDefaultArgs<ExtArgs>;
};
export type VendorIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type VendorIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $VendorPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Vendor";
    objects: {
        user: Prisma.$UserPayload<ExtArgs>;
        rfqInvitations: Prisma.$RfqVendorAssignmentPayload<ExtArgs>[];
        quotations: Prisma.$QuotationPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        userId: string;
        companyName: string;
        gstNumber: string;
        contactPhone: string;
        category: string;
        status: $Enums.VendorStatus;
        rating: runtime.Decimal;
    }, ExtArgs["result"]["vendor"]>;
    composites: {};
};
export type VendorGetPayload<S extends boolean | null | undefined | VendorDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VendorPayload, S>;
export type VendorCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<VendorFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VendorCountAggregateInputType | true;
};
export interface VendorDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Vendor'];
        meta: {
            name: 'Vendor';
        };
    };
    /**
     * Find zero or one Vendor that matches the filter.
     * @param {VendorFindUniqueArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends VendorFindUniqueArgs>(args: Prisma.SelectSubset<T, VendorFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Vendor that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {VendorFindUniqueOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends VendorFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VendorFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Vendor that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends VendorFindFirstArgs>(args?: Prisma.SelectSubset<T, VendorFindFirstArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Vendor that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindFirstOrThrowArgs} args - Arguments to find a Vendor
     * @example
     * // Get one Vendor
     * const vendor = await prisma.vendor.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends VendorFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VendorFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Vendors that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Vendors
     * const vendors = await prisma.vendor.findMany()
     *
     * // Get first 10 Vendors
     * const vendors = await prisma.vendor.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const vendorWithIdOnly = await prisma.vendor.findMany({ select: { id: true } })
     *
     */
    findMany<T extends VendorFindManyArgs>(args?: Prisma.SelectSubset<T, VendorFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Vendor.
     * @param {VendorCreateArgs} args - Arguments to create a Vendor.
     * @example
     * // Create one Vendor
     * const Vendor = await prisma.vendor.create({
     *   data: {
     *     // ... data to create a Vendor
     *   }
     * })
     *
     */
    create<T extends VendorCreateArgs>(args: Prisma.SelectSubset<T, VendorCreateArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Vendors.
     * @param {VendorCreateManyArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends VendorCreateManyArgs>(args?: Prisma.SelectSubset<T, VendorCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Vendors and returns the data saved in the database.
     * @param {VendorCreateManyAndReturnArgs} args - Arguments to create many Vendors.
     * @example
     * // Create many Vendors
     * const vendor = await prisma.vendor.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends VendorCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VendorCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Vendor.
     * @param {VendorDeleteArgs} args - Arguments to delete one Vendor.
     * @example
     * // Delete one Vendor
     * const Vendor = await prisma.vendor.delete({
     *   where: {
     *     // ... filter to delete one Vendor
     *   }
     * })
     *
     */
    delete<T extends VendorDeleteArgs>(args: Prisma.SelectSubset<T, VendorDeleteArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Vendor.
     * @param {VendorUpdateArgs} args - Arguments to update one Vendor.
     * @example
     * // Update one Vendor
     * const vendor = await prisma.vendor.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends VendorUpdateArgs>(args: Prisma.SelectSubset<T, VendorUpdateArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Vendors.
     * @param {VendorDeleteManyArgs} args - Arguments to filter Vendors to delete.
     * @example
     * // Delete a few Vendors
     * const { count } = await prisma.vendor.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends VendorDeleteManyArgs>(args?: Prisma.SelectSubset<T, VendorDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends VendorUpdateManyArgs>(args: Prisma.SelectSubset<T, VendorUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Vendors and returns the data updated in the database.
     * @param {VendorUpdateManyAndReturnArgs} args - Arguments to update many Vendors.
     * @example
     * // Update many Vendors
     * const vendor = await prisma.vendor.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Vendors and only return the `id`
     * const vendorWithIdOnly = await prisma.vendor.updateManyAndReturn({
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
    updateManyAndReturn<T extends VendorUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VendorUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Vendor.
     * @param {VendorUpsertArgs} args - Arguments to update or create a Vendor.
     * @example
     * // Update or create a Vendor
     * const vendor = await prisma.vendor.upsert({
     *   create: {
     *     // ... data to create a Vendor
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Vendor we want to update
     *   }
     * })
     */
    upsert<T extends VendorUpsertArgs>(args: Prisma.SelectSubset<T, VendorUpsertArgs<ExtArgs>>): Prisma.Prisma__VendorClient<runtime.Types.Result.GetResult<Prisma.$VendorPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Vendors.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorCountArgs} args - Arguments to filter Vendors to count.
     * @example
     * // Count the number of Vendors
     * const count = await prisma.vendor.count({
     *   where: {
     *     // ... the filter for the Vendors we want to count
     *   }
     * })
    **/
    count<T extends VendorCountArgs>(args?: Prisma.Subset<T, VendorCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], VendorCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends VendorAggregateArgs>(args: Prisma.Subset<T, VendorAggregateArgs>): Prisma.PrismaPromise<GetVendorAggregateType<T>>;
    /**
     * Group by Vendor.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {VendorGroupByArgs} args - Group by arguments.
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
    groupBy<T extends VendorGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: VendorGroupByArgs['orderBy'];
    } : {
        orderBy?: VendorGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, VendorGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVendorGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Vendor model
     */
    readonly fields: VendorFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Vendor.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__VendorClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    rfqInvitations<T extends Prisma.Vendor$rfqInvitationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vendor$rfqInvitationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqVendorAssignmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    quotations<T extends Prisma.Vendor$quotationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vendor$quotationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuotationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Vendor model
 */
export interface VendorFieldRefs {
    readonly id: Prisma.FieldRef<"Vendor", 'String'>;
    readonly userId: Prisma.FieldRef<"Vendor", 'String'>;
    readonly companyName: Prisma.FieldRef<"Vendor", 'String'>;
    readonly gstNumber: Prisma.FieldRef<"Vendor", 'String'>;
    readonly contactPhone: Prisma.FieldRef<"Vendor", 'String'>;
    readonly category: Prisma.FieldRef<"Vendor", 'String'>;
    readonly status: Prisma.FieldRef<"Vendor", 'VendorStatus'>;
    readonly rating: Prisma.FieldRef<"Vendor", 'Decimal'>;
}
/**
 * Vendor findUnique
 */
export type VendorFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter, which Vendor to fetch.
     */
    where: Prisma.VendorWhereUniqueInput;
};
/**
 * Vendor findUniqueOrThrow
 */
export type VendorFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter, which Vendor to fetch.
     */
    where: Prisma.VendorWhereUniqueInput;
};
/**
 * Vendor findFirst
 */
export type VendorFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter, which Vendor to fetch.
     */
    where?: Prisma.VendorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Vendors to fetch.
     */
    orderBy?: Prisma.VendorOrderByWithRelationInput | Prisma.VendorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Vendors.
     */
    cursor?: Prisma.VendorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Vendors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Vendors.
     */
    distinct?: Prisma.VendorScalarFieldEnum | Prisma.VendorScalarFieldEnum[];
};
/**
 * Vendor findFirstOrThrow
 */
export type VendorFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter, which Vendor to fetch.
     */
    where?: Prisma.VendorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Vendors to fetch.
     */
    orderBy?: Prisma.VendorOrderByWithRelationInput | Prisma.VendorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Vendors.
     */
    cursor?: Prisma.VendorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Vendors.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Vendors.
     */
    distinct?: Prisma.VendorScalarFieldEnum | Prisma.VendorScalarFieldEnum[];
};
/**
 * Vendor findMany
 */
export type VendorFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter, which Vendors to fetch.
     */
    where?: Prisma.VendorWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Vendors to fetch.
     */
    orderBy?: Prisma.VendorOrderByWithRelationInput | Prisma.VendorOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Vendors.
     */
    cursor?: Prisma.VendorWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Vendors from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Vendors.
     */
    skip?: number;
    distinct?: Prisma.VendorScalarFieldEnum | Prisma.VendorScalarFieldEnum[];
};
/**
 * Vendor create
 */
export type VendorCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * The data needed to create a Vendor.
     */
    data: Prisma.XOR<Prisma.VendorCreateInput, Prisma.VendorUncheckedCreateInput>;
};
/**
 * Vendor createMany
 */
export type VendorCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Vendors.
     */
    data: Prisma.VendorCreateManyInput | Prisma.VendorCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Vendor createManyAndReturn
 */
export type VendorCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * The data used to create many Vendors.
     */
    data: Prisma.VendorCreateManyInput | Prisma.VendorCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Vendor update
 */
export type VendorUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * The data needed to update a Vendor.
     */
    data: Prisma.XOR<Prisma.VendorUpdateInput, Prisma.VendorUncheckedUpdateInput>;
    /**
     * Choose, which Vendor to update.
     */
    where: Prisma.VendorWhereUniqueInput;
};
/**
 * Vendor updateMany
 */
export type VendorUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Vendors.
     */
    data: Prisma.XOR<Prisma.VendorUpdateManyMutationInput, Prisma.VendorUncheckedUpdateManyInput>;
    /**
     * Filter which Vendors to update
     */
    where?: Prisma.VendorWhereInput;
    /**
     * Limit how many Vendors to update.
     */
    limit?: number;
};
/**
 * Vendor updateManyAndReturn
 */
export type VendorUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * The data used to update Vendors.
     */
    data: Prisma.XOR<Prisma.VendorUpdateManyMutationInput, Prisma.VendorUncheckedUpdateManyInput>;
    /**
     * Filter which Vendors to update
     */
    where?: Prisma.VendorWhereInput;
    /**
     * Limit how many Vendors to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Vendor upsert
 */
export type VendorUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * The filter to search for the Vendor to update in case it exists.
     */
    where: Prisma.VendorWhereUniqueInput;
    /**
     * In case the Vendor found by the `where` argument doesn't exist, create a new Vendor with this data.
     */
    create: Prisma.XOR<Prisma.VendorCreateInput, Prisma.VendorUncheckedCreateInput>;
    /**
     * In case the Vendor was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.VendorUpdateInput, Prisma.VendorUncheckedUpdateInput>;
};
/**
 * Vendor delete
 */
export type VendorDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
    /**
     * Filter which Vendor to delete.
     */
    where: Prisma.VendorWhereUniqueInput;
};
/**
 * Vendor deleteMany
 */
export type VendorDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Vendors to delete
     */
    where?: Prisma.VendorWhereInput;
    /**
     * Limit how many Vendors to delete.
     */
    limit?: number;
};
/**
 * Vendor.rfqInvitations
 */
export type Vendor$rfqInvitationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Vendor.quotations
 */
export type Vendor$quotationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Vendor without action
 */
export type VendorDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Vendor
     */
    select?: Prisma.VendorSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Vendor
     */
    omit?: Prisma.VendorOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.VendorInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=Vendor.d.ts.map