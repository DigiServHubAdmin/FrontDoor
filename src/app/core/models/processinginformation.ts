import { FieldTypes, fieldProps, spFields } from "./interface";

export const ProcessingInformation: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },

    { InternalName: 'SupplierPaymentMethod', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'PORequested', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'RequisitionNumber', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCALegalEntity', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCAUnitCode', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCADepartmentCode', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCAAccountCode', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCAProjectCode', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'POCAISBNCode', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'PORequester', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'WorkspaceParties', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'ProposedContractAmount', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'CSGoodsServices', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'CSExpenses', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'CSCurrency', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },

    { InternalName: 'PONumber', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'FieldglassWFReqID', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];