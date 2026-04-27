import { FieldTypes, fieldProps, spFields } from "./interface";

export const Tasks: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'AssignedBy', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'AssignedTo', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'StartDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'DueDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'ParentTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'UserType', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Description', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Notes', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'AssignedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'CompletedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'Status', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];