import { Injectable, NotFoundException } from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { CategoryRepository } from './repository/category.repository';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class CategoriesService extends BaseService {
  constructor(private readonly categoryRepository: CategoryRepository) {
    super(categoryRepository as any);
  }

  async create(data: any): Promise<QueryResult> {
    return super.create({
      ...data,
      active: true,
      updated_at: Date.now(),
    });
  }

  async findAll(query?: any): Promise<getAllResult> {
    return super.findAll(query);
  }

  async findOne(query: any): Promise<WithId<Document>> {
    return super.findOne(query);
  }

  async update(filter: any, data: any): Promise<QueryResult> {
    await this.findOne({ filter });
    return super.update(filter, { ...data, updated_at: Date.now() });
  }

  async remove(filter: any): Promise<QueryResult> {
    await this.findOne({ filter });
    return super.update(filter, { active: false, updated_at: Date.now() });
  }
}
