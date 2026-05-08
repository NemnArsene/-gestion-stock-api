"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseRepository = void 0;
const common_1 = require("@nestjs/common");
const mongodb_1 = require("mongodb");
const database_mongodb_1 = require("../../database/database-mongodb");
let BaseRepository = class BaseRepository {
    constructor() {
        this.snitchCollectionName = 'snitchs';
        if (!this.collectionName)
            this.collectionName = this.getCollectionName();
        this.database = database_mongodb_1.MongoDatabase.getInstance();
    }
    async create(document) {
        return await (await this.getCollection()).insertOne(document);
    }
    async createMany(document) {
        return await (await this.getCollection()).insertMany(document);
    }
    async findAll(query) {
        const collection = await this.getCollection();
        return collection
            .find(query?.filter ?? {})
            .project(query?.projection ?? {})
            .sort(query?.sort ?? '_id', query?.way ?? -1)
            .skip(query?.offset ?? 0)
            .limit(query?.limit ?? 0)
            .toArray();
    }
    async findAllPaged(query, cursorField = '_id') {
        const collection = await this.getCollection();
        const filter = { ...query.filter };
        if (query.offset && query.offset > 0 && query.lastId) {
            const operator = (query.way || -1) === -1 ? '$lt' : '$gt';
            filter[cursorField] = { [operator]: cursorField === '_id' ? new mongodb_1.ObjectId(query.lastId) : query.lastId };
        }
        return collection
            .find(filter)
            .project(query.projection ?? {})
            .sort(query.sort ?? cursorField, query.way ?? -1)
            .limit(query.limit ?? 50)
            .toArray();
    }
    async findAllAggregate(agregation) {
        return (await this.getCollection()).aggregate(agregation ?? []).toArray();
    }
    async baseAggregation(query, keyToAggragete) {
        const value = keyToAggragete === 'ItemNumber' ? { $toDouble: '$TransactionQuantity' } : 1;
        const matchExpression = {
            $match: {
                ...query?.filter,
                [`${keyToAggragete}`]: { $exists: true }
            }
        };
        const groupExpression = {
            $group: {
                '_id': `$${keyToAggragete}`,
                'total': {
                    '$sum': value
                }
            }
        };
        const projectExpression = {
            $project: {
                "label": "$_id",
                "total": '$total',
                _id: 0
            }
        };
        const sortExpressions = { $sort: { 'total': -1 } };
        return await this.findAllAggregate([matchExpression, groupExpression, projectExpression, sortExpressions]);
    }
    async getFilterAuthorization(query, keyForFilters) {
        const data = {};
        for (const idKey of keyForFilters) {
            const matchExpression = {
                $match: {
                    ...query,
                    [`${idKey}`]: { $exists: true },
                }
            };
            const groupExpression = {
                $group: {
                    '_id': `$${idKey}`,
                    'total': {
                        '$sum': 1
                    }
                }
            };
            const projectExpression = {
                $project: {
                    label: "$_id",
                    _id: 0
                }
            };
            const result = await this.findAllAggregate([matchExpression, groupExpression, projectExpression]);
            data[`data${idKey}`] = result ?? [];
        }
        return data;
    }
    async findAndModify(query, document) {
        this.setMongoId(query.filter);
        const collection = await this.getCollection();
        return await collection.findOneAndUpdate(query.filter, { $set: document }, { projection: query.projection ?? {} });
    }
    async findOne(query) {
        this.setMongoId(query.filter);
        return (await this.getCollection()).findOne(query.filter, {
            projection: query.projection ?? {},
        });
    }
    async count(query) {
        return (await this.getCollection()).countDocuments(query);
    }
    async update(filter, document) {
        this.setMongoId(filter);
        return (await this.getCollection()).updateOne(filter, { $set: document });
    }
    async updateMany(filter, document) {
        this.setMongoId(filter);
        if (Array.isArray(document)) {
            return (await this.getCollection()).updateMany(filter, document);
        }
        else {
            return (await this.getCollection()).updateMany(filter, { $set: document });
        }
    }
    async updateDeleteFeild(filter, document) {
        this.setMongoId(filter);
        return (await this.getCollection()).updateOne(filter, { $unset: document });
    }
    async getCollection() {
        return (await this.database.getDatabase()).collection(this.collectionName);
    }
    async getSnitchCollection() {
        return (await this.database.getDatabase()).collection(this.snitchCollectionName);
    }
    getCollectionName() {
        const className = this.constructor.name;
        const regexResult = className.match(/[A-Z][a-z]+/g);
        if (!regexResult)
            return '';
        let collectionName = '';
        const match = regexResult[1];
        collectionName = match === 'Repository'
            ? className.replace(match, '').toLowerCase()
            : className.replace(`${match}Repository`, `_${match}`).toLowerCase();
        return collectionName.endsWith('y')
            ? collectionName.replace('y', 'ies')
            : collectionName + 's';
    }
    setMongoId(filter) {
        if ('_id' in filter && typeof filter?._id === 'string') {
            filter._id = new mongodb_1.ObjectId(filter?._id);
        }
    }
};
exports.BaseRepository = BaseRepository;
exports.BaseRepository = BaseRepository = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], BaseRepository);
//# sourceMappingURL=base.repository.js.map