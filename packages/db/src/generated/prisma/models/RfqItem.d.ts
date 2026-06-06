import type * as runtime from "@prisma/client/runtime/library";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model RfqItem
 *
 */
export type RfqItemModel = runtime.Types.Result.DefaultSelection<Prisma.$RfqItemPayload>;
export type AggregateRfqItem = {
    _count: RfqItemCountAggregateOutputType | null;
    _avg: RfqItemAvgAggregateOutputType | null;
    _sum: RfqItemSumAggregateOutputType | null;
    _min: RfqItemMinAggregateOutputType | null;
    _max: RfqItemMaxAggregateOutputType | null;
};
export type RfqItemAvgAggregateOutputType = {
    quantity: number | null;
};
export type RfqItemSumAggregateOutputType = {
    quantity: number | null;
};
export type RfqItemMinAggregateOutputType = {
    id: string | null;
    rfqId: string | null;
    productName: string | null;
    quantity: number | null;
};
export type RfqItemMaxAggregateOutputType = {
    id: string | null;
    rfqId: string | null;
    productName: string | null;
    quantity: number | null;
};
export type RfqItemCountAggregateOutputType = {
    id: number;
    rfqId: number;
    productName: number;
    quantity: number;
    _all: number;
};
export type RfqItemAvgAggregateInputType = {
    quantity?: true;
};
export type RfqItemSumAggregateInputType = {
    quantity?: true;
};
export type RfqItemMinAggregateInputType = {
    id?: true;
    rfqId?: true;
    productName?: true;
    quantity?: true;
};
export type RfqItemMaxAggregateInputType = {
    id?: true;
    rfqId?: true;
    productName?: true;
    quantity?: true;
};
export type RfqItemCountAggregateInputType = {
    id?: true;
    rfqId?: true;
    productName?: true;
    quantity?: true;
    _all?: true;
};
export type RfqItemAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RfqItem to aggregate.
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqItems to fetch.
     */
    orderBy?: Prisma.RfqItemOrderByWithRelationInput | Prisma.RfqItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.RfqItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RfqItems
    **/
    _count?: true | RfqItemCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: RfqItemAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: RfqItemSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: RfqItemMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: RfqItemMaxAggregateInputType;
};
export type GetRfqItemAggregateType<T extends RfqItemAggregateArgs> = {
    [P in keyof T & keyof AggregateRfqItem]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateRfqItem[P]> : Prisma.GetScalarType<T[P], AggregateRfqItem[P]>;
};
export type RfqItemGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RfqItemWhereInput;
    orderBy?: Prisma.RfqItemOrderByWithAggregationInput | Prisma.RfqItemOrderByWithAggregationInput[];
    by: Prisma.RfqItemScalarFieldEnum[] | Prisma.RfqItemScalarFieldEnum;
    having?: Prisma.RfqItemScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RfqItemCountAggregateInputType | true;
    _avg?: RfqItemAvgAggregateInputType;
    _sum?: RfqItemSumAggregateInputType;
    _min?: RfqItemMinAggregateInputType;
    _max?: RfqItemMaxAggregateInputType;
};
export type RfqItemGroupByOutputType = {
    id: string;
    rfqId: string;
    productName: string;
    quantity: number;
    _count: RfqItemCountAggregateOutputType | null;
    _avg: RfqItemAvgAggregateOutputType | null;
    _sum: RfqItemSumAggregateOutputType | null;
    _min: RfqItemMinAggregateOutputType | null;
    _max: RfqItemMaxAggregateOutputType | null;
};
type GetRfqItemGroupByPayload<T extends RfqItemGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<RfqItemGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof RfqItemGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], RfqItemGroupByOutputType[P]> : Prisma.GetScalarType<T[P], RfqItemGroupByOutputType[P]>;
}>>;
export type RfqItemWhereInput = {
    AND?: Prisma.RfqItemWhereInput | Prisma.RfqItemWhereInput[];
    OR?: Prisma.RfqItemWhereInput[];
    NOT?: Prisma.RfqItemWhereInput | Prisma.RfqItemWhereInput[];
    id?: Prisma.UuidFilter<"RfqItem"> | string;
    rfqId?: Prisma.UuidFilter<"RfqItem"> | string;
    productName?: Prisma.StringFilter<"RfqItem"> | string;
    quantity?: Prisma.IntFilter<"RfqItem"> | number;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    quotationItems?: Prisma.QuotationItemListRelationFilter;
};
export type RfqItemOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    productName?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    rfq?: Prisma.RfqOrderByWithRelationInput;
    quotationItems?: Prisma.QuotationItemOrderByRelationAggregateInput;
};
export type RfqItemWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.RfqItemWhereInput | Prisma.RfqItemWhereInput[];
    OR?: Prisma.RfqItemWhereInput[];
    NOT?: Prisma.RfqItemWhereInput | Prisma.RfqItemWhereInput[];
    rfqId?: Prisma.UuidFilter<"RfqItem"> | string;
    productName?: Prisma.StringFilter<"RfqItem"> | string;
    quantity?: Prisma.IntFilter<"RfqItem"> | number;
    rfq?: Prisma.XOR<Prisma.RfqScalarRelationFilter, Prisma.RfqWhereInput>;
    quotationItems?: Prisma.QuotationItemListRelationFilter;
}, "id">;
export type RfqItemOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    productName?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    _count?: Prisma.RfqItemCountOrderByAggregateInput;
    _avg?: Prisma.RfqItemAvgOrderByAggregateInput;
    _max?: Prisma.RfqItemMaxOrderByAggregateInput;
    _min?: Prisma.RfqItemMinOrderByAggregateInput;
    _sum?: Prisma.RfqItemSumOrderByAggregateInput;
};
export type RfqItemScalarWhereWithAggregatesInput = {
    AND?: Prisma.RfqItemScalarWhereWithAggregatesInput | Prisma.RfqItemScalarWhereWithAggregatesInput[];
    OR?: Prisma.RfqItemScalarWhereWithAggregatesInput[];
    NOT?: Prisma.RfqItemScalarWhereWithAggregatesInput | Prisma.RfqItemScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"RfqItem"> | string;
    rfqId?: Prisma.UuidWithAggregatesFilter<"RfqItem"> | string;
    productName?: Prisma.StringWithAggregatesFilter<"RfqItem"> | string;
    quantity?: Prisma.IntWithAggregatesFilter<"RfqItem"> | number;
};
export type RfqItemCreateInput = {
    id?: string;
    productName: string;
    quantity: number;
    rfq: Prisma.RfqCreateNestedOneWithoutItemsInput;
    quotationItems?: Prisma.QuotationItemCreateNestedManyWithoutRfqItemInput;
};
export type RfqItemUncheckedCreateInput = {
    id?: string;
    rfqId: string;
    productName: string;
    quantity: number;
    quotationItems?: Prisma.QuotationItemUncheckedCreateNestedManyWithoutRfqItemInput;
};
export type RfqItemUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    rfq?: Prisma.RfqUpdateOneRequiredWithoutItemsNestedInput;
    quotationItems?: Prisma.QuotationItemUpdateManyWithoutRfqItemNestedInput;
};
export type RfqItemUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    quotationItems?: Prisma.QuotationItemUncheckedUpdateManyWithoutRfqItemNestedInput;
};
export type RfqItemCreateManyInput = {
    id?: string;
    rfqId: string;
    productName: string;
    quantity: number;
};
export type RfqItemUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RfqItemUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RfqItemListRelationFilter = {
    every?: Prisma.RfqItemWhereInput;
    some?: Prisma.RfqItemWhereInput;
    none?: Prisma.RfqItemWhereInput;
};
export type RfqItemOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type RfqItemCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    productName?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type RfqItemAvgOrderByAggregateInput = {
    quantity?: Prisma.SortOrder;
};
export type RfqItemMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    productName?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type RfqItemMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    rfqId?: Prisma.SortOrder;
    productName?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
};
export type RfqItemSumOrderByAggregateInput = {
    quantity?: Prisma.SortOrder;
};
export type RfqItemScalarRelationFilter = {
    is?: Prisma.RfqItemWhereInput;
    isNot?: Prisma.RfqItemWhereInput;
};
export type RfqItemCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput> | Prisma.RfqItemCreateWithoutRfqInput[] | Prisma.RfqItemUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutRfqInput | Prisma.RfqItemCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.RfqItemCreateManyRfqInputEnvelope;
    connect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
};
export type RfqItemUncheckedCreateNestedManyWithoutRfqInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput> | Prisma.RfqItemCreateWithoutRfqInput[] | Prisma.RfqItemUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutRfqInput | Prisma.RfqItemCreateOrConnectWithoutRfqInput[];
    createMany?: Prisma.RfqItemCreateManyRfqInputEnvelope;
    connect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
};
export type RfqItemUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput> | Prisma.RfqItemCreateWithoutRfqInput[] | Prisma.RfqItemUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutRfqInput | Prisma.RfqItemCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.RfqItemUpsertWithWhereUniqueWithoutRfqInput | Prisma.RfqItemUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.RfqItemCreateManyRfqInputEnvelope;
    set?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    disconnect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    delete?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    connect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    update?: Prisma.RfqItemUpdateWithWhereUniqueWithoutRfqInput | Prisma.RfqItemUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.RfqItemUpdateManyWithWhereWithoutRfqInput | Prisma.RfqItemUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.RfqItemScalarWhereInput | Prisma.RfqItemScalarWhereInput[];
};
export type RfqItemUncheckedUpdateManyWithoutRfqNestedInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput> | Prisma.RfqItemCreateWithoutRfqInput[] | Prisma.RfqItemUncheckedCreateWithoutRfqInput[];
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutRfqInput | Prisma.RfqItemCreateOrConnectWithoutRfqInput[];
    upsert?: Prisma.RfqItemUpsertWithWhereUniqueWithoutRfqInput | Prisma.RfqItemUpsertWithWhereUniqueWithoutRfqInput[];
    createMany?: Prisma.RfqItemCreateManyRfqInputEnvelope;
    set?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    disconnect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    delete?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    connect?: Prisma.RfqItemWhereUniqueInput | Prisma.RfqItemWhereUniqueInput[];
    update?: Prisma.RfqItemUpdateWithWhereUniqueWithoutRfqInput | Prisma.RfqItemUpdateWithWhereUniqueWithoutRfqInput[];
    updateMany?: Prisma.RfqItemUpdateManyWithWhereWithoutRfqInput | Prisma.RfqItemUpdateManyWithWhereWithoutRfqInput[];
    deleteMany?: Prisma.RfqItemScalarWhereInput | Prisma.RfqItemScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type RfqItemCreateNestedOneWithoutQuotationItemsInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedCreateWithoutQuotationItemsInput>;
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutQuotationItemsInput;
    connect?: Prisma.RfqItemWhereUniqueInput;
};
export type RfqItemUpdateOneRequiredWithoutQuotationItemsNestedInput = {
    create?: Prisma.XOR<Prisma.RfqItemCreateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedCreateWithoutQuotationItemsInput>;
    connectOrCreate?: Prisma.RfqItemCreateOrConnectWithoutQuotationItemsInput;
    upsert?: Prisma.RfqItemUpsertWithoutQuotationItemsInput;
    connect?: Prisma.RfqItemWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.RfqItemUpdateToOneWithWhereWithoutQuotationItemsInput, Prisma.RfqItemUpdateWithoutQuotationItemsInput>, Prisma.RfqItemUncheckedUpdateWithoutQuotationItemsInput>;
};
export type RfqItemCreateWithoutRfqInput = {
    id?: string;
    productName: string;
    quantity: number;
    quotationItems?: Prisma.QuotationItemCreateNestedManyWithoutRfqItemInput;
};
export type RfqItemUncheckedCreateWithoutRfqInput = {
    id?: string;
    productName: string;
    quantity: number;
    quotationItems?: Prisma.QuotationItemUncheckedCreateNestedManyWithoutRfqItemInput;
};
export type RfqItemCreateOrConnectWithoutRfqInput = {
    where: Prisma.RfqItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput>;
};
export type RfqItemCreateManyRfqInputEnvelope = {
    data: Prisma.RfqItemCreateManyRfqInput | Prisma.RfqItemCreateManyRfqInput[];
    skipDuplicates?: boolean;
};
export type RfqItemUpsertWithWhereUniqueWithoutRfqInput = {
    where: Prisma.RfqItemWhereUniqueInput;
    update: Prisma.XOR<Prisma.RfqItemUpdateWithoutRfqInput, Prisma.RfqItemUncheckedUpdateWithoutRfqInput>;
    create: Prisma.XOR<Prisma.RfqItemCreateWithoutRfqInput, Prisma.RfqItemUncheckedCreateWithoutRfqInput>;
};
export type RfqItemUpdateWithWhereUniqueWithoutRfqInput = {
    where: Prisma.RfqItemWhereUniqueInput;
    data: Prisma.XOR<Prisma.RfqItemUpdateWithoutRfqInput, Prisma.RfqItemUncheckedUpdateWithoutRfqInput>;
};
export type RfqItemUpdateManyWithWhereWithoutRfqInput = {
    where: Prisma.RfqItemScalarWhereInput;
    data: Prisma.XOR<Prisma.RfqItemUpdateManyMutationInput, Prisma.RfqItemUncheckedUpdateManyWithoutRfqInput>;
};
export type RfqItemScalarWhereInput = {
    AND?: Prisma.RfqItemScalarWhereInput | Prisma.RfqItemScalarWhereInput[];
    OR?: Prisma.RfqItemScalarWhereInput[];
    NOT?: Prisma.RfqItemScalarWhereInput | Prisma.RfqItemScalarWhereInput[];
    id?: Prisma.UuidFilter<"RfqItem"> | string;
    rfqId?: Prisma.UuidFilter<"RfqItem"> | string;
    productName?: Prisma.StringFilter<"RfqItem"> | string;
    quantity?: Prisma.IntFilter<"RfqItem"> | number;
};
export type RfqItemCreateWithoutQuotationItemsInput = {
    id?: string;
    productName: string;
    quantity: number;
    rfq: Prisma.RfqCreateNestedOneWithoutItemsInput;
};
export type RfqItemUncheckedCreateWithoutQuotationItemsInput = {
    id?: string;
    rfqId: string;
    productName: string;
    quantity: number;
};
export type RfqItemCreateOrConnectWithoutQuotationItemsInput = {
    where: Prisma.RfqItemWhereUniqueInput;
    create: Prisma.XOR<Prisma.RfqItemCreateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedCreateWithoutQuotationItemsInput>;
};
export type RfqItemUpsertWithoutQuotationItemsInput = {
    update: Prisma.XOR<Prisma.RfqItemUpdateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedUpdateWithoutQuotationItemsInput>;
    create: Prisma.XOR<Prisma.RfqItemCreateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedCreateWithoutQuotationItemsInput>;
    where?: Prisma.RfqItemWhereInput;
};
export type RfqItemUpdateToOneWithWhereWithoutQuotationItemsInput = {
    where?: Prisma.RfqItemWhereInput;
    data: Prisma.XOR<Prisma.RfqItemUpdateWithoutQuotationItemsInput, Prisma.RfqItemUncheckedUpdateWithoutQuotationItemsInput>;
};
export type RfqItemUpdateWithoutQuotationItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    rfq?: Prisma.RfqUpdateOneRequiredWithoutItemsNestedInput;
};
export type RfqItemUncheckedUpdateWithoutQuotationItemsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    rfqId?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type RfqItemCreateManyRfqInput = {
    id?: string;
    productName: string;
    quantity: number;
};
export type RfqItemUpdateWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    quotationItems?: Prisma.QuotationItemUpdateManyWithoutRfqItemNestedInput;
};
export type RfqItemUncheckedUpdateWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
    quotationItems?: Prisma.QuotationItemUncheckedUpdateManyWithoutRfqItemNestedInput;
};
export type RfqItemUncheckedUpdateManyWithoutRfqInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    productName?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.IntFieldUpdateOperationsInput | number;
};
/**
 * Count Type RfqItemCountOutputType
 */
export type RfqItemCountOutputType = {
    quotationItems: number;
};
export type RfqItemCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    quotationItems?: boolean | RfqItemCountOutputTypeCountQuotationItemsArgs;
};
/**
 * RfqItemCountOutputType without action
 */
export type RfqItemCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqItemCountOutputType
     */
    select?: Prisma.RfqItemCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * RfqItemCountOutputType without action
 */
export type RfqItemCountOutputTypeCountQuotationItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.QuotationItemWhereInput;
};
export type RfqItemSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    productName?: boolean;
    quantity?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotationItems?: boolean | Prisma.RfqItem$quotationItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RfqItemCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqItem"]>;
export type RfqItemSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    productName?: boolean;
    quantity?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqItem"]>;
export type RfqItemSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    rfqId?: boolean;
    productName?: boolean;
    quantity?: boolean;
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["rfqItem"]>;
export type RfqItemSelectScalar = {
    id?: boolean;
    rfqId?: boolean;
    productName?: boolean;
    quantity?: boolean;
};
export type RfqItemOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "rfqId" | "productName" | "quantity", ExtArgs["result"]["rfqItem"]>;
export type RfqItemInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
    quotationItems?: boolean | Prisma.RfqItem$quotationItemsArgs<ExtArgs>;
    _count?: boolean | Prisma.RfqItemCountOutputTypeDefaultArgs<ExtArgs>;
};
export type RfqItemIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
};
export type RfqItemIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    rfq?: boolean | Prisma.RfqDefaultArgs<ExtArgs>;
};
export type $RfqItemPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "RfqItem";
    objects: {
        rfq: Prisma.$RfqPayload<ExtArgs>;
        quotationItems: Prisma.$QuotationItemPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        rfqId: string;
        productName: string;
        quantity: number;
    }, ExtArgs["result"]["rfqItem"]>;
    composites: {};
};
export type RfqItemGetPayload<S extends boolean | null | undefined | RfqItemDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$RfqItemPayload, S>;
export type RfqItemCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<RfqItemFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: RfqItemCountAggregateInputType | true;
};
export interface RfqItemDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['RfqItem'];
        meta: {
            name: 'RfqItem';
        };
    };
    /**
     * Find zero or one RfqItem that matches the filter.
     * @param {RfqItemFindUniqueArgs} args - Arguments to find a RfqItem
     * @example
     * // Get one RfqItem
     * const rfqItem = await prisma.rfqItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RfqItemFindUniqueArgs>(args: Prisma.SelectSubset<T, RfqItemFindUniqueArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one RfqItem that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RfqItemFindUniqueOrThrowArgs} args - Arguments to find a RfqItem
     * @example
     * // Get one RfqItem
     * const rfqItem = await prisma.rfqItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RfqItemFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, RfqItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RfqItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemFindFirstArgs} args - Arguments to find a RfqItem
     * @example
     * // Get one RfqItem
     * const rfqItem = await prisma.rfqItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RfqItemFindFirstArgs>(args?: Prisma.SelectSubset<T, RfqItemFindFirstArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first RfqItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemFindFirstOrThrowArgs} args - Arguments to find a RfqItem
     * @example
     * // Get one RfqItem
     * const rfqItem = await prisma.rfqItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RfqItemFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, RfqItemFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more RfqItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RfqItems
     * const rfqItems = await prisma.rfqItem.findMany()
     *
     * // Get first 10 RfqItems
     * const rfqItems = await prisma.rfqItem.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const rfqItemWithIdOnly = await prisma.rfqItem.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RfqItemFindManyArgs>(args?: Prisma.SelectSubset<T, RfqItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a RfqItem.
     * @param {RfqItemCreateArgs} args - Arguments to create a RfqItem.
     * @example
     * // Create one RfqItem
     * const RfqItem = await prisma.rfqItem.create({
     *   data: {
     *     // ... data to create a RfqItem
     *   }
     * })
     *
     */
    create<T extends RfqItemCreateArgs>(args: Prisma.SelectSubset<T, RfqItemCreateArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many RfqItems.
     * @param {RfqItemCreateManyArgs} args - Arguments to create many RfqItems.
     * @example
     * // Create many RfqItems
     * const rfqItem = await prisma.rfqItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RfqItemCreateManyArgs>(args?: Prisma.SelectSubset<T, RfqItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many RfqItems and returns the data saved in the database.
     * @param {RfqItemCreateManyAndReturnArgs} args - Arguments to create many RfqItems.
     * @example
     * // Create many RfqItems
     * const rfqItem = await prisma.rfqItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many RfqItems and only return the `id`
     * const rfqItemWithIdOnly = await prisma.rfqItem.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RfqItemCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, RfqItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a RfqItem.
     * @param {RfqItemDeleteArgs} args - Arguments to delete one RfqItem.
     * @example
     * // Delete one RfqItem
     * const RfqItem = await prisma.rfqItem.delete({
     *   where: {
     *     // ... filter to delete one RfqItem
     *   }
     * })
     *
     */
    delete<T extends RfqItemDeleteArgs>(args: Prisma.SelectSubset<T, RfqItemDeleteArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one RfqItem.
     * @param {RfqItemUpdateArgs} args - Arguments to update one RfqItem.
     * @example
     * // Update one RfqItem
     * const rfqItem = await prisma.rfqItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RfqItemUpdateArgs>(args: Prisma.SelectSubset<T, RfqItemUpdateArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more RfqItems.
     * @param {RfqItemDeleteManyArgs} args - Arguments to filter RfqItems to delete.
     * @example
     * // Delete a few RfqItems
     * const { count } = await prisma.rfqItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RfqItemDeleteManyArgs>(args?: Prisma.SelectSubset<T, RfqItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RfqItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RfqItems
     * const rfqItem = await prisma.rfqItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RfqItemUpdateManyArgs>(args: Prisma.SelectSubset<T, RfqItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more RfqItems and returns the data updated in the database.
     * @param {RfqItemUpdateManyAndReturnArgs} args - Arguments to update many RfqItems.
     * @example
     * // Update many RfqItems
     * const rfqItem = await prisma.rfqItem.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more RfqItems and only return the `id`
     * const rfqItemWithIdOnly = await prisma.rfqItem.updateManyAndReturn({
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
    updateManyAndReturn<T extends RfqItemUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, RfqItemUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one RfqItem.
     * @param {RfqItemUpsertArgs} args - Arguments to update or create a RfqItem.
     * @example
     * // Update or create a RfqItem
     * const rfqItem = await prisma.rfqItem.upsert({
     *   create: {
     *     // ... data to create a RfqItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RfqItem we want to update
     *   }
     * })
     */
    upsert<T extends RfqItemUpsertArgs>(args: Prisma.SelectSubset<T, RfqItemUpsertArgs<ExtArgs>>): Prisma.Prisma__RfqItemClient<runtime.Types.Result.GetResult<Prisma.$RfqItemPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of RfqItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemCountArgs} args - Arguments to filter RfqItems to count.
     * @example
     * // Count the number of RfqItems
     * const count = await prisma.rfqItem.count({
     *   where: {
     *     // ... the filter for the RfqItems we want to count
     *   }
     * })
    **/
    count<T extends RfqItemCountArgs>(args?: Prisma.Subset<T, RfqItemCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], RfqItemCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a RfqItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RfqItemAggregateArgs>(args: Prisma.Subset<T, RfqItemAggregateArgs>): Prisma.PrismaPromise<GetRfqItemAggregateType<T>>;
    /**
     * Group by RfqItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RfqItemGroupByArgs} args - Group by arguments.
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
    groupBy<T extends RfqItemGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: RfqItemGroupByArgs['orderBy'];
    } : {
        orderBy?: RfqItemGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, RfqItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRfqItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RfqItem model
     */
    readonly fields: RfqItemFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for RfqItem.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__RfqItemClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    rfq<T extends Prisma.RfqDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RfqDefaultArgs<ExtArgs>>): Prisma.Prisma__RfqClient<runtime.Types.Result.GetResult<Prisma.$RfqPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    quotationItems<T extends Prisma.RfqItem$quotationItemsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.RfqItem$quotationItemsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$QuotationItemPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the RfqItem model
 */
export interface RfqItemFieldRefs {
    readonly id: Prisma.FieldRef<"RfqItem", 'String'>;
    readonly rfqId: Prisma.FieldRef<"RfqItem", 'String'>;
    readonly productName: Prisma.FieldRef<"RfqItem", 'String'>;
    readonly quantity: Prisma.FieldRef<"RfqItem", 'Int'>;
}
/**
 * RfqItem findUnique
 */
export type RfqItemFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqItem to fetch.
     */
    where: Prisma.RfqItemWhereUniqueInput;
};
/**
 * RfqItem findUniqueOrThrow
 */
export type RfqItemFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqItem to fetch.
     */
    where: Prisma.RfqItemWhereUniqueInput;
};
/**
 * RfqItem findFirst
 */
export type RfqItemFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqItem to fetch.
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqItems to fetch.
     */
    orderBy?: Prisma.RfqItemOrderByWithRelationInput | Prisma.RfqItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RfqItems.
     */
    cursor?: Prisma.RfqItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RfqItems.
     */
    distinct?: Prisma.RfqItemScalarFieldEnum | Prisma.RfqItemScalarFieldEnum[];
};
/**
 * RfqItem findFirstOrThrow
 */
export type RfqItemFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqItem to fetch.
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqItems to fetch.
     */
    orderBy?: Prisma.RfqItemOrderByWithRelationInput | Prisma.RfqItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RfqItems.
     */
    cursor?: Prisma.RfqItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqItems.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RfqItems.
     */
    distinct?: Prisma.RfqItemScalarFieldEnum | Prisma.RfqItemScalarFieldEnum[];
};
/**
 * RfqItem findMany
 */
export type RfqItemFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which RfqItems to fetch.
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RfqItems to fetch.
     */
    orderBy?: Prisma.RfqItemOrderByWithRelationInput | Prisma.RfqItemOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RfqItems.
     */
    cursor?: Prisma.RfqItemWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RfqItems from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RfqItems.
     */
    skip?: number;
    distinct?: Prisma.RfqItemScalarFieldEnum | Prisma.RfqItemScalarFieldEnum[];
};
/**
 * RfqItem create
 */
export type RfqItemCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a RfqItem.
     */
    data: Prisma.XOR<Prisma.RfqItemCreateInput, Prisma.RfqItemUncheckedCreateInput>;
};
/**
 * RfqItem createMany
 */
export type RfqItemCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many RfqItems.
     */
    data: Prisma.RfqItemCreateManyInput | Prisma.RfqItemCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * RfqItem createManyAndReturn
 */
export type RfqItemCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqItem
     */
    select?: Prisma.RfqItemSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqItem
     */
    omit?: Prisma.RfqItemOmit<ExtArgs> | null;
    /**
     * The data used to create many RfqItems.
     */
    data: Prisma.RfqItemCreateManyInput | Prisma.RfqItemCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqItemIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * RfqItem update
 */
export type RfqItemUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a RfqItem.
     */
    data: Prisma.XOR<Prisma.RfqItemUpdateInput, Prisma.RfqItemUncheckedUpdateInput>;
    /**
     * Choose, which RfqItem to update.
     */
    where: Prisma.RfqItemWhereUniqueInput;
};
/**
 * RfqItem updateMany
 */
export type RfqItemUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update RfqItems.
     */
    data: Prisma.XOR<Prisma.RfqItemUpdateManyMutationInput, Prisma.RfqItemUncheckedUpdateManyInput>;
    /**
     * Filter which RfqItems to update
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * Limit how many RfqItems to update.
     */
    limit?: number;
};
/**
 * RfqItem updateManyAndReturn
 */
export type RfqItemUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RfqItem
     */
    select?: Prisma.RfqItemSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RfqItem
     */
    omit?: Prisma.RfqItemOmit<ExtArgs> | null;
    /**
     * The data used to update RfqItems.
     */
    data: Prisma.XOR<Prisma.RfqItemUpdateManyMutationInput, Prisma.RfqItemUncheckedUpdateManyInput>;
    /**
     * Filter which RfqItems to update
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * Limit how many RfqItems to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RfqItemIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * RfqItem upsert
 */
export type RfqItemUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the RfqItem to update in case it exists.
     */
    where: Prisma.RfqItemWhereUniqueInput;
    /**
     * In case the RfqItem found by the `where` argument doesn't exist, create a new RfqItem with this data.
     */
    create: Prisma.XOR<Prisma.RfqItemCreateInput, Prisma.RfqItemUncheckedCreateInput>;
    /**
     * In case the RfqItem was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.RfqItemUpdateInput, Prisma.RfqItemUncheckedUpdateInput>;
};
/**
 * RfqItem delete
 */
export type RfqItemDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which RfqItem to delete.
     */
    where: Prisma.RfqItemWhereUniqueInput;
};
/**
 * RfqItem deleteMany
 */
export type RfqItemDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which RfqItems to delete
     */
    where?: Prisma.RfqItemWhereInput;
    /**
     * Limit how many RfqItems to delete.
     */
    limit?: number;
};
/**
 * RfqItem.quotationItems
 */
export type RfqItem$quotationItemsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuotationItem
     */
    select?: Prisma.QuotationItemSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the QuotationItem
     */
    omit?: Prisma.QuotationItemOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.QuotationItemInclude<ExtArgs> | null;
    where?: Prisma.QuotationItemWhereInput;
    orderBy?: Prisma.QuotationItemOrderByWithRelationInput | Prisma.QuotationItemOrderByWithRelationInput[];
    cursor?: Prisma.QuotationItemWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.QuotationItemScalarFieldEnum | Prisma.QuotationItemScalarFieldEnum[];
};
/**
 * RfqItem without action
 */
export type RfqItemDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=RfqItem.d.ts.map