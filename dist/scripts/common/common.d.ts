import { Document, InsertManyResult } from "mongodb";
export declare function dropCollection(collectionName: string): Promise<void>;
export declare function verifyIfCollectionExist(collectionName: string): Promise<number>;
export declare function table(input: {
    [key: string]: any;
}[]): void;
export declare function setLoader(text?: string): void;
export declare const stopLoader: (result: InsertManyResult<Document> | boolean) => void;
