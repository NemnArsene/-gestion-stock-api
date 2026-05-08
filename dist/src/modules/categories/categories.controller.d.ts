import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(dto: CreateCategoryDto): Promise<QueryResult>;
    findAll(req: any, shop?: ShopId): Promise<getAllResult>;
    findOne(id: string): Promise<import("mongodb").WithId<import("bson").Document>>;
    update(id: string, dto: Partial<CreateCategoryDto>): Promise<QueryResult>;
    remove(id: string): Promise<QueryResult>;
}
