import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { CategoryRepository } from './repository/category.repository';
export declare class CategoriesService extends BaseService {
    private readonly categoryRepository;
    constructor(categoryRepository: CategoryRepository);
    create(data: any): Promise<QueryResult>;
    findAll(query?: any): Promise<getAllResult>;
    findOne(query: any): Promise<WithId<Document>>;
    update(filter: any, data: any): Promise<QueryResult>;
    remove(filter: any): Promise<QueryResult>;
}
