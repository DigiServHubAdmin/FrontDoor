import { FieldTypes, fieldProps, spFields } from "./interface";

export const IListTemplate: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Id', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Hidden', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsPrivate', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'Description', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'InternalName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },

];