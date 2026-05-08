import { Module } from '@nestjs/common';
import { MovementsService } from './movements.service';
import { MovementsController } from './movements.controller';
import { MovementRepository } from './repository/movement.repository';

@Module({
  providers: [MovementsService, MovementRepository],
  controllers: [MovementsController],
  exports: [MovementsService, MovementRepository],
})
export class MovementsModule {}
