import { Body, Controller, Get, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { InventoriesService } from './inventories.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';
import { CreateInventoryDto } from './dto/create-inventory.dto';

@ApiTags('Inventories')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('inventories')
export class InventoriesController {
  constructor(private readonly inventoriesService: InventoriesService) {}

  @Post()
  @ApiOperation({ summary: 'Enregistrer un inventaire physique' })
  async create(
    @Body() dto: CreateInventoryDto,
    @Req() req: any,
    @Query('shop') queryShop?: ShopId,
  ) {
    const user = req.user;
    const shop = dto.shop || queryShop || user.shop;

    if (user.category === 300 && !shop) {
      const shops: ShopId[] = ['TRADEX', 'SHELL'];
      const results = [];
      for (const s of shops) {
        results.push(await this.inventoriesService.create(dto, s, user._id));
      }
      return results[0];
    }

    return this.inventoriesService.create(dto, shop, user._id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les inventaires par boutique' })
  findAll(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    const filter: any = {};
    if (resolvedShop) filter.shop = resolvedShop;
    return this.inventoriesService.findAll({ filter });
  }
}
