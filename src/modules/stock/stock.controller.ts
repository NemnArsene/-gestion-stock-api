import {
  Body, Controller, Get, Param, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { StockService } from './stock.service';
import { CreateStockEntryDto } from './dto/create-stock-entry.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Stock')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('stock')
export class StockController {
  constructor(private readonly stockService: StockService) {}

  @Post('entries')
  @ApiOperation({ summary: 'Enregistrer une entrée de stock (réception marchandise)' })
  async create(@Body() dto: CreateStockEntryDto, @Req() req: any, @Query('shop') queryShop?: ShopId) {
    const user = req.user;
    const shop = dto.shop || queryShop || user.shop;

    // If Admin and NO shop specified anywhere, record for ALL boutiques
    if (user.category === 300 && !shop) {
      const results = [];
      const shops: ShopId[] = ['TRADEX', 'SHELL'];
      for (const s of shops) {
        results.push(await this.stockService.create({ ...dto, shop: s }, user._id));
      }
      return results[0]; // Return the first one or a combined response
    }

    return this.stockService.create({ ...dto, shop }, user._id);
  }

  @Get('levels')
  @ApiOperation({ summary: 'Lister les niveaux de stock par boutique' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAllLevels(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.stockService.findAllStockLevels(resolvedShop);
  }

  @Get('levels/:productId')
  @ApiOperation({ summary: 'Stock actuel d\'un produit' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'] })
  getLevelByProduct(
    @Param('productId') productId: string,
    @Query('shop') shop?: ShopId,
    @Req() req?: any,
  ) {
    const resolvedShop: ShopId | undefined = req.user?.category === 300 ? shop : req.user?.shop;
    return this.stockService.getStockByProduct(productId, resolvedShop ?? null);
  }

  @Get('entries')
  @ApiOperation({ summary: 'Historique des entrées de stock' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAllEntries(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.stockService.findAllStockEntries(resolvedShop);
  }

  @Get('value')
  @ApiOperation({ summary: 'Valeur totale du stock (CUMP)' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  getStockValue(@Query('shop') shop?: ShopId, @Req() req?: any) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.stockService.getTotalStockValue(resolvedShop ?? null);
  }
}
