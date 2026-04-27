import { FieldTypes, fieldProps, spFields } from "./interface";

export const Profiles: spFields[] = [
    { InternalName: 'Title', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'UserName', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'Manager', FieldTypeKind: FieldTypes.User, fieldProps: fieldProps.User },
    { InternalName: 'Queues', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Workstream', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'IsAvailable', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'AutomaticReplies', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },

    { InternalName: 'Region', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'SupportRegion', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Languages', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'DeliveryCenter', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },
    { InternalName: 'Expertise', FieldTypeKind: FieldTypes.Note, fieldProps: fieldProps.NotePlain },


    { InternalName: 'Timezone', FieldTypeKind: FieldTypes.Text, fieldProps: fieldProps.Text },
    { InternalName: 'IsReadOnly', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsBusinessUser', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsSME', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsPODLead', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsSystemAdmin', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsSuperUser', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
    { InternalName: 'IsLTMember', FieldTypeKind: FieldTypes.Boolean, fieldProps: fieldProps.Boolean },
];