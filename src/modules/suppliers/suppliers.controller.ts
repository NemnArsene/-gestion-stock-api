import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { SuppliersService } from './suppliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Suppliers')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  @Post()
  @ApiOperation({ summary: 'Créer un fournisseur' })
  async create(@Body() dto: CreateSupplierDto, @Req() req: any, @Query('shop') queryShop?: ShopId) {
    const user = req.user;
    const shop = dto.shop || queryShop || user.shop;

    if (user.category === 300 && !shop) {
      const shops: ShopId[] = ['TRADEX', 'SHELL'];
      const results = [];
      for (const s of shops) {
        results.push(await this.suppliersService.create({ ...dto, shop: s } as any));
      }
      return results[0];
    }

    return this.suppliersService.create({ ...dto, shop } as any);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les fournisseurs par boutique' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAll(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    const filter: any = {};
    if (resolvedShop) filter.shop = resolvedShop;
    return this.suppliersService.findAll({ filter });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'un fournisseur' })
  findOne(@Param('id') id: string) {
    return this.suppliersService.findOne({ filter: { _id: id } });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier un fournisseur' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateSupplierDto>) {
    return this.suppliersService.update({ _id: id }, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer (désactiver) un fournisseur' })
  remove(@Param('id') id: string) {
    return this.suppliersService.remove({ _id: id });
  }
}
