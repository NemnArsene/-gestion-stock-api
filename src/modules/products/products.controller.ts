import {
  Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Produits')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un produit dans le catalogue' })
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto as any);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les produits d\'une boutique' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAll(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    const filter: any = { active: true };
    if (resolvedShop) filter.shop = resolvedShop;
    return this.productsService.findAll({ filter });
  }

  @Get('alerts')
  @ApiOperation({ summary: 'Produits en rupture ou en alerte de stock bas' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  getAlerts(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    return this.productsService.getStockAlerts(resolvedShop ?? null);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d\'un produit' })
  findOne(@Param('id') id: string) {
    return this.productsService.findOne({ filter: { _id: id } });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un produit' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateProductDto>) {
    return this.productsService.update({ _id: id }, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Désactiver (suppression logique) un produit' })
  remove(@Param('id') id: string) {
    return this.productsService.remove({ _id: id });
  }

  @Post('recalculate-abc/:shop')
  @ApiOperation({ summary: 'Recalculer la classification ABC (admin)' })
  recalculateAbc(@Param('shop') shop: ShopId) {
    return this.productsService.recalculateAbcClassification(shop);
  }

  @Post('import')
  @ApiOperation({ summary: 'Importer des produits en masse' })
  importProducts(@Body() products: any[]) {
    return this.productsService.importProducts(products);
  }
}
