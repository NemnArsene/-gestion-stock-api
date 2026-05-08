import { Module } from '@nestjs/common';
import { SnitchsService } from './snitchs.service';
import { SnitchsController } from './snitchs.controller';
import { SnitchRepository } from './repository';
import { SnitchsListener } from './snitchs.listener';

@Module({
  controllers: [SnitchsController],
  providers: [SnitchsService, SnitchRepository, SnitchsListener],
  exports: [SnitchsService, SnitchRepository]
})
export class SnitchsModule { }
