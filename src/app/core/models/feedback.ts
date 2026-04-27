import { FieldTypes, fieldProps, spFields } from "./interface";

export const Feedback: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'LegalPro', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'Requestor', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'Timeliness', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Number },
    { InternalName: 'Quality', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Knowledge', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Collaboration', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'OverallSatisfaction', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Comments', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Status', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];