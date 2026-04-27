import { FieldTypes, fieldProps, spFields } from "./interface";

export const QualityCheck: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'Qcer', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'Comments', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'InScope', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'CorrectTemplate', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'CWCheck', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'PrivacyCheck', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'AssignedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'CompletedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'Status', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
]; 