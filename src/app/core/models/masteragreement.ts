import { FieldTypes, fieldProps, spFields } from "./interface";

export const MasterAgreement: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'GoverningTerms', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'GTEffectiveDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'ApplicableAddendum', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'AAEffectiveDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'ContractTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SupplierProjectManager', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SupplierKeyPersonanel', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'MGHProjectManager', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'LocationOfServices', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'DescriptionOfServices', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    
    { InternalName: 'ProductTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    
];