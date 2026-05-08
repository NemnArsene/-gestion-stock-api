import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { SupplierRepository } from './repository/supplier.repository';
export declare class SuppliersService extends BaseService {
    private readonly supplierRepository;
    constructor(supplierRepository: SupplierRepository);
    create(data: any): Promise<QueryResult>;
    findAll(query?: any): Promise<getAllResult>;
    findOne(query: any): Promise<WithId<Document>>;
    update(filter: any, data: any): Promise<QueryResult>;
    remove(filter: any): Promise<QueryResult>;
}
