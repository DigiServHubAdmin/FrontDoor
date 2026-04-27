export type CommentData = {
    d?:D;
}

export type D = {
    result?: DResult[];
}

export type DResult = {
    metadata?: ResultMetadata;
    likedBy?: LikedBy;
    replies?: LikedBy;
    author?: Author;
    createdDate?: Date;
    id?: string;
    isLikedByUser?: boolean;
    isReply?: boolean;
    itemId?: number;
    likeCount?: number;
    listId?: string;
    mentions?: Mentions;
    modifiedDate?: Date | null;
    parentId?: string;
    replyCount?: number;
    text?: string;
}

export type Author = {
    metadata?: AuthorMetadata;
    directoryObjectId?: null;
    email?: string;
    expiration?: null;
    id?: number;
    isActive?: boolean;
    isExternal?: boolean;
    jobTitle?: null;
    loginName?: string;
    name?: string;
    principalType?: number;
    userId?: null;
    userPrincipalName?: null
}

export type AuthorMetadata = {
    type?: string;
}

export type LikedBy = {
    deferred?: Deferred;
}

export type Deferred = {
    uri?: string;
}

export type Mentions = {
    metadata?: AuthorMetadata;
    results?: MentionsResult[];
}

export type MentionsResult = {
    email?: string;
    id?: number;
    loginName?: string;
    name?: string;
}
export type ResultMetadata = {
    id?: string;
    uri?: string;
    type?: string;
}

//converts JSON strings to.from your types
export class Convert {
    public static toCommmentData(json: string): CommentData {
        return JSON.parse(json);
    }

    public static commentDataToJson(value:CommentData):string {
        return JSON.stringify(value);
    }
}