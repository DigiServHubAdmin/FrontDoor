import { FieldTypes, fieldProps, spFields } from "./interface";

export const Bulletin: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Meesage', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Region', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'AnnouncementType', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'EventDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'Hyperlink', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];