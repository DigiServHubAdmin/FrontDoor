import { FieldTypes, fieldProps, spFields } from "./interface";

export const DDCollection: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Collection', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain }
];