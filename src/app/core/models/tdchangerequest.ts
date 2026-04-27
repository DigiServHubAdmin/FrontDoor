import { FieldTypes, fieldProps, spFields } from "./interface";

export const TDChangeRequest: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },

    { InternalName: 'CRDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'CINumber', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ContractTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SupplierName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'CurrentSpend', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'UpdatedTotalSpend', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'TDName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'TDEffectiveDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    
    { InternalName: 'GoverningTerms', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'GTEffectiveDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'ApplicableAddendum', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'AAEffectiveDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },

    { InternalName: 'ChangeTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ChangeDescription', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'TotalSpendChange', FieldTypeKind: FieldTypes.Currency, fieldProps: fieldProps.Currency },
    { InternalName: 'TimeScheduleForChange', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'AssumptionsAndImpacts', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Supplier', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'MGHLegalEntity', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];