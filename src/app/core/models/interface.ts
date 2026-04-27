import { IField, IFieldAddResult, FieldUserSelectionMode } from "@pnp/sp/fields/types";

export let fieldProps = {
    Text: { MaxLength: 255, Group: "My Group" },
    NotePlain: { NumberOfLines: 6, RichText: false, RestrictedMode: false, AppendOnly: false, AllowHyperlink: false, Group: "My Group" },
    NoteRichText: { NumberOfLines: 6, RichText: true, RestrictedMode: false, AppendOnly: false, AllowHyperlink: true, Group: "My Group" },
    NoteAppend: { NumberOfLines: 6, RichText: false, RestrictedMode: false, AppendOnly: true, AllowHyperlink: false, Group: "My Group" },
    Number: { MinimumValue: 1, MaximumValue: 100, Group: "My Group" },
    Currency: { MinimumValue: 0, MaximumValue: 100, CurrencyLocaleId: 1033, Group: "My Group" },
    DateTime: { Group: "My Group" },
    Boolean: { Group: "My Group" },
    User: { SelectionMode: FieldUserSelectionMode.PeopleOnly, Group: "My Group" },
} as const;

export declare const enum FieldTypes {
    Invalid = 0,
    Integer = 1,
    Text = 2,
    Note = 3,
    DateTime = 4,
    Counter = 5,
    Choice = 6,
    Lookup = 7,
    Boolean = 8,
    Number = 9,
    Currency = 10,
    URL = 11,
    Computed = 12,
    Threading = 13,
    Guid = 14,
    MultiChoice = 15,
    GridChoice = 16,
    Calculated = 17,
    File = 18,
    Attachments = 19,
    User = 20,
    Recurrence = 21,
    CrossProjectLink = 22,
    ModStat = 23,
    Error = 24,
    ContentTypeId = 25,
    PageSeparator = 26,
    ThreadIndex = 27,
    WorkflowStatus = 28,
    AllDayEvent = 29,
    WorkflowEventType = 30
}

export interface spFields {
    InternalName: string;
    FieldTypeKind: FieldTypes;
    fieldProps: any;
    Exception?:boolean
};