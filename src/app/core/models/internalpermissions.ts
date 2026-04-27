import { FieldTypes, fieldProps, spFields } from "./interface";

export const InternalPermissions: spFields[] = [
    { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },

    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ISBN', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ContentAuthor', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Edition', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Copyright', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ChaptersRequested', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'FileFormat', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'RequestorEmailAddress', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'DueDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },

    { InternalName: 'SalesRepRequestingFiles', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'ReasonForAdditionalContent', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'ProfessorName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SchoolName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SchoolAddress', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'CourseName', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'StudentsAccessingContent', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    { InternalName: 'SpecialComments', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },

    { InternalName: 'ECCPStatus', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'TPContent', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'DocuSignId', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'DocuSignStatus', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Template', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];