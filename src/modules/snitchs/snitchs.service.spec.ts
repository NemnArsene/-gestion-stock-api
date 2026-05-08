import { Test, TestingModule } from '@nestjs/testing';
import { SnitchsService } from './snitchs.service';

describe('SnitchsService', () => {
  let service: SnitchsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SnitchsService],
    }).compile();

    service = module.get<SnitchsService>(SnitchsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
