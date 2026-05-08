import { Collection, Document, InsertManyResult, InsertOneResult, UpdateResult, WithId } from 'mongodb';
import { MongoDatabase } from 'src/database/database-mongodb';
import { RepositoryInterface } from '../interfaces';
export declare class BaseRepository implements RepositoryInterface {
    collectionName: string;
    private snitchCollectionName;
    database: MongoDatabase;
    constructor();
    create(document: Document): Promise<InsertOneResult<Document>>;
    createMany(document: Document[]): Promise<InsertManyResult<Document>>;
    findAll(query?: QueryOptions): Promise<Document[]>;
    findAllPaged(query: QueryOptions, cursorField?: string): Promise<Document[]>;
    findAllAggregate(agregation: any): Promise<Document[]>;
    baseAggregation(query: QueryOptions, keyToAggragete: string): Promise<BaseAggregationResult[]>;
    getFilterAuthorization(query: QueryFilter, keyForFilters: string[]): Promise<{}>;
    findAndModify(query: QueryOptions, document: Document): Promise<any>;
    findOne(query: QueryOptions): Promise<WithId<Document>>;
    count(query: QueryFilter): Promise<number>;
    update(filter: QueryFilter, document: Document): Promise<UpdateResult>;
    updateMany(filter: QueryFilter, document: Document | any[]): Promise<any>;
    updateDeleteFeild(filter: QueryFilter, document: Document): Promise<UpdateResult>;
    getCollection(): Promise<Collection<Document>>;
    getSnitchCollection(): Promise<Collection<Document>>;
    protected getCollectionName(): string;
    private setMongoId;
}
