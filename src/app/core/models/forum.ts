import { FieldTypes, fieldProps, spFields } from "./interface";

export const Forum: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'Message', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Replies', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Tags', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Validity', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    { InternalName: 'Status', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },

    // { InternalName: 'AssignedBy', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    // { InternalName: 'AssignedTo', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    // { InternalName: 'DueDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    // { InternalName: 'ParentID', FieldTypeKind: FieldTypes.Number, fieldProps: fieldProps.Number },
    // { InternalName: 'ParentTitle', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    // { InternalName: 'UserType', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    // { InternalName: 'Notes', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    // { InternalName: 'AssignedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    // { InternalName: 'CompletedDate', FieldTypeKind: FieldTypes.DateTime, fieldProps: fieldProps.DateTime },
    // { InternalName: 'Status', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
];

// Id: [""],
// Title: ["", [Validators.required]],
// Message: [],
// Replies: [],
// Tags: [],
// Validity: [],
// Status: [],
// Author: [],
// AuthorId: [],
// AuthorEMail: [],
// Created: [],
// TagValue: [],
// TargetModule: []