import { Injectable, NotFoundException } from '@nestjs/common';
import { Document, WithId } from 'mongodb';
import { BaseService } from '@gestion-stock/common/base';
import { SupplierRepository } from './repository/supplier.repository';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class SuppliersService extends BaseService {
  constructor(private readonly supplierRepository: SupplierRepository) {
    super(supplierRepository as any);
  }

  async create(data: any): Promise<QueryResult> {
    return super.create({
      ...data,
      active: true,
      created_at: Date.now(),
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
