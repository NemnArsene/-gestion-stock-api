import { Controller, Get, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { MovementsService } from './movements.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Movements')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('movements')
export class MovementsController {
  constructor(private readonly movementsService: MovementsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister le journal des mouvements' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  @ApiQuery({ name: 'from', type: String, required: false })
  @ApiQuery({ name: 'to', type: String, required: false })
  findAll(
    @Req() req: any,
    @Query('shop') shop?: ShopId,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    if (from && to) {
      return this.movementsService.findByDateRange(resolvedShop ?? null, new Date(from), new Date(to));
    }
    const filter: any = {};
    if (resolvedShop) filter.shop = resolvedShop;
    return this.movementsService.findAll({ filter });
  }
}
