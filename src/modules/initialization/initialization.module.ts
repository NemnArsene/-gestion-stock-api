import { Module } from '@nestjs/common';
import { InitializationService } from './initialization.service';

@Module({
  providers: [InitializationService],
})
export class InitializationModule {}
