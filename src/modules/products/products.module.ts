import { Module, forwardRef } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';
import { ProductRepository } from './repository/product.repository';
import { CumpHistoryRepository } from './repository/cump-history.repository';
import { ABCClassificationTask } from './tasks/abc-classification.task';
import { SalesModule } from '../sales/sales.module';
import { CategoriesModule } from '../categories/categories.module';

@Module({
  imports: [forwardRef(() => SalesModule), CategoriesModule],
  providers: [ProductsService, ProductRepository, CumpHistoryRepository, ABCClassificationTask],
  controllers: [ProductsController],
  exports: [ProductsService, ProductRepository, CumpHistoryRepository],
})
export class ProductsModule {}
