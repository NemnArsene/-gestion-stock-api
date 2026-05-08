"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseService = void 0;
const common_1 = require("@nestjs/common");
const moment_1 = __importDefault(require("moment"));
const helpers_1 = require("../helpers/helpers");
const convict_config_1 = __importDefault(require("../../../convict-config"));
class BaseService {
    constructor(repository) {
        this.repository = repository;
        this.logger = new common_1.Logger(this.constructor.name);
        this.isSnitchEnabled = convict_config_1.default.get('activeSnitch');
    }
    async create(data, operatorId) {
        this.validateRepository();
        this.validateData(data);
        try {
            const enrichedData = this.enrichDocumentData(data);
            const newDocument = await this.repository.create(enrichedData);
            if (!newDocument?.insertedId) {
                throw new common_1.InternalServerErrorException((0, helpers_1.t)('error.ON_CREATION'));
            }
            this.logSnitchOperation('CREATE', newDocument.insertedId, enrichedData);
            return (0, helpers_1.setResponse)(200, (0, helpers_1.t)('success.CREATED'), newDocument.insertedId);
        }
        catch (error) {
            this.logger.error('Error creating document', error);
            throw error;
        }
    }
    async createMany(datas) {
        this.validateRepository();
        this.validateDataArray(datas);
        try {
            const enrichedData = datas.map(data => this.enrichDocumentData(data));
            const newDocuments = await this.repository.createMany(enrichedData);
            if (!newDocuments?.insertedIds || Object.keys(newDocuments.insertedIds).length === 0) {
                throw new common_1.InternalServerErrorException((0, helpers_1.t)('error.ON_CREATION'));
            }
            this.logSnitchOperation('CREATE', newDocuments.insertedIds, enrichedData);
            return (0, helpers_1.setResponse)(200, (0, helpers_1.t)('success.CREATED'), newDocuments.insertedIds);
        }
        catch (error) {
            this.logger.error('Error creating multiple documents', error);
            throw error;
        }
    }
    async findAll(query) {
        this.validateRepository();
        try {
            const processedQuery = this.processQueryOptions(query);
            const [data, count] = await Promise.all([
                this.repository.findAll(processedQuery),
                this.count(processedQuery.filter)
            ]);
            if (typeof count !== 'number') {
                throw new common_1.InternalServerErrorException('Invalid count result');
            }
            return { data, count };
        }
        catch (error) {
            this.logger.error('Error finding all documents', error);
            throw error;
        }
    }
    async findAllAggregate(aggregation) {
        this.validateRepository();
        this.validateAggregationPipeline(aggregation);
        try {
            return await this.repository.findAllAggregate(aggregation);
        }
        catch (error) {
            this.logger.error('Error executing aggregation', error);
            throw error;
        }
    }
    async findOne(query) {
        this.validateRepository();
        try {
            const processedQuery = this.processQueryOptions(query);
            const document = await this.repository.findOne(processedQuery);
            if (!document) {
                throw new common_1.NotFoundException((0, helpers_1.t)('error.NOT_FOUND'));
            }
            return document;
        }
        catch (error) {
            this.logger.error('Error finding document', error);
            throw error;
        }
    }
    async findAndModify(query, data) {
        this.validateRepository();
        this.validateData(data);
        try {
            const processedQuery = this.processQueryOptions(query);
            const document = await this.repository.findAndModify(processedQuery, data);
            if (!document) {
                throw new common_1.NotFoundException((0, helpers_1.t)('error.NOT_FOUND'));
            }
            return document;
        }
        catch (error) {
            this.logger.error('Error finding and modifying document', error);
            throw error;
        }
    }
    async count(query) {
        this.validateRepository();
        try {
            const processedQuery = this.processDateFilter(query);
            return await this.repository.count(processedQuery);
        }
        catch (error) {
            this.logger.error('Error counting documents', error);
            throw error;
        }
    }
    async update(filter, data) {
        this.validateRepository();
        this.validateData(data);
        try {
            const existingDocument = await this.repository.findOne({ filter });
            if (!existingDocument) {
                throw new common_1.NotFoundException((0, helpers_1.t)('error.NOT_FOUND'));
            }
            const cleanData = this.cleanUpdateData(data);
            const updatedDocument = await this.repository.update(filter, cleanData);
            if (!updatedDocument.acknowledged) {
                throw new common_1.InternalServerErrorException((0, helpers_1.t)('error.ON_UPDATE'));
            }
            this.logSnitchOperation('UPDATE', existingDocument._id, cleanData, existingDocument);
            return (0, helpers_1.setResponse)(200, (0, helpers_1.t)('success.UPDATED'));
        }
        catch (error) {
            this.logger.error('Error updating document', error);
            throw error;
        }
    }
    async updateMany(filter, data) {
        this.validateRepository();
        this.validateData(data);
        try {
            const cleanData = this.cleanUpdateData(data);
            const updatedDocument = await this.repository.updateMany(filter, cleanData);
            if (!updatedDocument.acknowledged) {
                throw new common_1.InternalServerErrorException((0, helpers_1.t)('error.ON_UPDATE'));
            }
            this.logSnitchOperation('UPDATE', null, cleanData);
            return (0, helpers_1.setResponse)(200, (0, helpers_1.t)('success.UPDATED'));
        }
        catch (error) {
            this.logger.error('Error updating multiple documents', error);
            throw error;
        }
    }
    async getFilterElementsByKeys(query, keyForFilters) {
        this.validateRepository();
        try {
            const processedQuery = this.processDateFilter(query);
            const data = {};
            const promises = keyForFilters.map(async (idKey) => {
                const result = await this.repository.baseAggregation({ filter: processedQuery }, idKey);
                return { key: idKey, data: result ?? [] };
            });
            const results = await Promise.all(promises);
            results.forEach(({ key, data: resultData }) => {
                data[`data${key}`] = resultData;
            });
            return data;
        }
        catch (error) {
            this.logger.error('Error getting filter elements by keys', error);
            throw error;
        }
    }
    async verifyDataExist(filter) {
        this.validateRepository();
        try {
            const document = await this.repository.findOne({ filter });
            return !!document;
        }
        catch (error) {
            this.logger.error('Error verifying data existence', error);
            throw error;
        }
    }
    validateRepository() {
        if (!this.repository) {
            throw new common_1.InternalServerErrorException('Repository not initialized');
        }
    }
    validateData(data) {
        if (!data || (typeof data === 'object' && Object.keys(data).length === 0)) {
            throw new common_1.BadRequestException('Data cannot be empty');
        }
    }
    validateDataArray(data) {
        if (!Array.isArray(data) || data.length === 0) {
            throw new common_1.BadRequestException('Data array cannot be empty');
        }
    }
    validateAggregationPipeline(aggregation) {
        if (!Array.isArray(aggregation)) {
            throw new common_1.BadRequestException('Aggregation pipeline must be an array');
        }
    }
    enrichDocumentData(data) {
        return {
            ...data,
            enable: data.enable ?? true,
            created_at: data.created_at ?? (0, moment_1.default)().valueOf(),
        };
    }
    cleanUpdateData(data) {
        if (Array.isArray(data)) {
            return data;
        }
        const cleanData = { ...data };
        delete cleanData._id;
        return cleanData;
    }
    processQueryOptions(query) {
        if (!query)
            return {};
        let processedQuery = { ...query };
        processedQuery = (0, helpers_1.extractPaginationData)(processedQuery);
        processedQuery = (0, helpers_1.extractSortingData)(processedQuery);
        processedQuery = (0, helpers_1.extractProjectionData)(processedQuery);
        processedQuery = (0, helpers_1.convertParams)(processedQuery);
        if (processedQuery?.filter && ('startDate' in processedQuery.filter || 'endDate' in processedQuery.filter)) {
            processedQuery = (0, helpers_1.setDateFilter)(processedQuery);
        }
        return processedQuery;
    }
    processDateFilter(query) {
        if (query && ('startDate' in query || 'endDate' in query)) {
            return (0, helpers_1.converDateFilter)(query);
        }
        return query;
    }
    async logSnitchOperation(action, documentId, newData, oldData) {
        if (!this.isSnitchEnabled || !BaseService.eventEmitter)
            return;
        try {
            const user = (0, helpers_1.getUser)();
            const payload = {
                action,
                user: {
                    _id: user?._id?.toString() || 'SYSTEME',
                    category: user?.category || 300,
                    firstName: user?.firstName || 'SYSTEME',
                    lastName: user?.lastName || 'SUDO',
                    phone: user?.phone,
                },
                shop: user?.shop || newData?.shop || oldData?.shop || 'GLOBAL',
                newData: documentId ? { _id: documentId, ...newData } : newData,
                oldData,
                collectionName: this.repository?.collectionName,
                description: this.generateSnitchDescription(action, user, documentId, user?.shop || newData?.shop || oldData?.shop),
            };
            BaseService.eventEmitter.emit('snitch.log', payload);
        }
        catch (error) {
            this.logger.warn('Error emitting snitch event', error);
        }
    }
    generateSnitchDescription(action, user, documentId, shop) {
        const userName = user?.firstName || user?._id || 'Unknown';
        const collectionName = this.repository?.collectionName || 'Unknown';
        const shopInfo = shop ? ` in shop ${shop}` : '';
        switch (action) {
            case 'CREATE':
                return `User ${userName} created data with id ${documentId} in collection ${collectionName}${shopInfo}`;
            case 'UPDATE':
                return `User ${userName} updated data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
            case 'DELETE':
                return `User ${userName} deleted data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
            case 'SOFT_DELETE':
                return `User ${userName} deactivated data ${documentId ? `with id ${documentId}` : ''} in collection ${collectionName}${shopInfo}`;
            default:
                return `User ${userName} performed ${action} operation in collection ${collectionName}${shopInfo}`;
        }
    }
}
exports.BaseService = BaseService;
//# sourceMappingURL=base.service.js.map