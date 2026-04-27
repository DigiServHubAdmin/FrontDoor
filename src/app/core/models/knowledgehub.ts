import { FieldTypes, fieldProps, spFields } from "./interface";

export const KnowledgeHub: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Description', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Category', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ViewCount', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'ItemVersion', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'TargetModule', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Owner', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
];