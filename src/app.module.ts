import { MiddlewareConsumer, Module, NestModule, RequestMethod, OnApplicationBootstrap } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CommonModule } from './common/common.module';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { AuthorizationsModule } from './modules/authorizations/authorizations.module';
import { SnitchsModule } from './modules/snitchs/snitchs.module';
import { CategoriesModule } from './modules/categories/categories.module';
import { ProductsModule } from './modules/products/products.module';
import { StockModule } from './modules/stock/stock.module';
import { SalesModule } from './modules/sales/sales.module';
import { MovementsModule } from './modules/movements/movements.module';
import { InventoriesModule } from './modules/inventories/inventories.module';
import { SuppliersModule } from './modules/suppliers/suppliers.module';
import { ReportingModule } from './modules/reporting/reporting.module';
import { ShopsModule } from './modules/shops/shops.module';
import { InitializationModule } from './modules/initialization/initialization.module';
import { RedisModule } from './database/redis.module';

import { RequestContextModule } from 'nestjs-request-context';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { APP_GUARD } from '@nestjs/core';
import config from '../convict-config';
import { EventEmitterModule, EventEmitter2 } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { MonitoringModule } from './modules/monitoring/monitoring.module';
import { MaintenanceMiddleware } from './infrastructures/middlewares/maintenance.middleware';
import { BaseService } from './common/base/base.service';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      throttlers: [
        { name: 'short', ttl: 60000, limit: 10 }, // 10 req/min par défaut
      ],
    }),
    RequestContextModule,
    ConfigModule.forRoot({
      isGlobal: true,
      load: [() => config],
    }),
    DatabaseModule,
    RedisModule,
    EventEmitterModule.forRoot(),
    ScheduleModule.forRoot(),
    CommonModule,
    AuthModule,
    UsersModule,
    AuthorizationsModule,
    SnitchsModule,
    CategoriesModule,
    ProductsModule,
    StockModule,
    SalesModule,
    MovementsModule,
    InventoriesModule,
    SuppliersModule,
    ReportingModule,
    ShopsModule,
    InitializationModule,
    MonitoringModule,
  ],
  providers: [
    // Guard global Throttler — §2.3 de l'audit
    { provide: APP_GUARD, useClass: ThrottlerGuard },
  ],
})
export class AppModule implements NestModule, OnApplicationBootstrap {
  constructor(private readonly eventEmitter: EventEmitter2) { }

  onApplicationBootstrap() {
    // Initialiser l'émetteur d'événements global pour BaseService
    BaseService.eventEmitter = this.eventEmitter;
  }

  configure(consumer: MiddlewareConsumer): void {
    // Appliquer le middleware de maintenance sur toutes les routes
    consumer
      .apply(MaintenanceMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });
  }
}
