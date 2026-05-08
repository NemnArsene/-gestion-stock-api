import {
  Body, Controller, Get, Param, Patch, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { SalesService } from './sales.service';
import { CreateSaleDto } from './dto/create-sale.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Ventes')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('sales')
export class SalesController {
  constructor(private readonly salesService: SalesService) {}

  @Post()
  @ApiOperation({ summary: 'Enregistrer une vente' })
  create(@Body() dto: CreateSaleDto, @Req() req: any) {
    return this.salesService.create(dto, req.user._id);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les ventes d\'une boutique' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAll(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    const filter: any = {};
    if (resolvedShop) filter.shop = resolvedShop;
    return this.salesService.findAll({ filter });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d\'une vente' })
  findOne(@Param('id') id: string) {
    return this.salesService.findOne({ filter: { _id: id } });
  }

  @Patch(':id/validate')
  @ApiOperation({ summary: 'Valider une vente (verrouille définitivement)' })
  validate(@Param('id') id: string) {
    return this.salesService.validate(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une vente (impossible si validée)' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateSaleDto>) {
    return this.salesService.update({ _id: id }, dto);
  }
}
