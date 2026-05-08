import { Controller, Get, Param, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { ReportingService } from './reporting.service';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Reporting & Dashboard')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('reporting')
export class ReportingController {
  constructor(private readonly reportingService: ReportingService) {}

  @Get('dashboard')
  @ApiOperation({ summary: 'KPIs dashboard (admin = consolidé, gérant = sa boutique)' })
  getDashboard(@Req() req: any) {
    const shop = req.user.category === 300 ? null : req.user.shop as ShopId;
    return this.reportingService.getDashboard(shop);
  }

  @Get('comparison')
  @ApiOperation({ summary: 'Comparatif TRADEX vs SHELL (admin uniquement)' })
  @ApiQuery({ name: 'from', type: String, example: '2026-01-01' })
  @ApiQuery({ name: 'to', type: String, example: '2026-05-31' })
  getComparison(@Query('from') from: string, @Query('to') to: string) {
    return this.reportingService.getComparison(new Date(from), new Date(to));
  }

  @Get('top-products')
  @ApiOperation({ summary: 'Top produits par CA (Pareto 80/20)' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  @ApiQuery({ name: 'limit', type: Number, required: false })
  @ApiQuery({ name: 'days', type: Number, required: false })
  getTopProducts(
    @Req() req: any,
    @Query('shop') shop?: ShopId,
    @Query('limit') limit = 10,
    @Query('days') days = 30,
  ) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.reportingService.getTopProducts(resolvedShop ?? null, +limit, +days);
  }

  @Get('stockout-forecast')
  @ApiOperation({ summary: 'Prévisions de rupture de stock' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  getStockoutForecast(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.reportingService.getStockoutForecast(resolvedShop ?? null);
  }

  @Get('revenue-trend')
  @ApiOperation({ summary: 'Tendance CA sur les N derniers jours' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  @ApiQuery({ name: 'days', type: Number, required: false })
  getRevenueTrend(
    @Req() req: any,
    @Query('shop') shop?: ShopId,
    @Query('days') days = 30,
  ) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.reportingService.getRevenueTrend(resolvedShop ?? null, +days);
  }

  @Get('sales-by-agent')
  @ApiOperation({ summary: 'Ventes par agent (30 derniers jours)' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  getSalesByAgent(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.reportingService.getSalesByOperator(resolvedShop ?? null);
  }
}
