import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiQuery, ApiTags } from '@nestjs/swagger';
import { JwtGuard } from '@gestion-stock-module/auth/guard';
import { ShopGuard } from '@gestion-stock-module/auth/guard/shop.guard';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { ShopId } from '@gestion-stock-module/users/entities/user.entity';

@ApiTags('Categories')
@ApiBearerAuth()
@UseGuards(JwtGuard, ShopGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) { }

  @Post()
  @ApiOperation({ summary: 'Créer une catégorie' })
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto as any);
  }

  @Get()
  @ApiOperation({ summary: 'Lister les catégories par boutique' })
  @ApiQuery({ name: 'shop', enum: ['TRADEX', 'SHELL'], required: false })
  findAll(@Req() req: any, @Query('shop') shop?: ShopId) {
    const resolvedShop: ShopId | undefined = req.user.category === 300 ? shop : req.user.shop;
    const filter: any = {};
    if (resolvedShop) filter.shop = resolvedShop;
    return this.categoriesService.findAll({ filter });
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'une catégorie' })
  findOne(@Param('id') id: string) {
    return this.categoriesService.findOne({ filter: { _id: id } });
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une catégorie' })
  update(@Param('id') id: string, @Body() dto: Partial<CreateCategoryDto>) {
    return this.categoriesService.update({ _id: id }, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer (désactiver) une catégorie' })
  remove(@Param('id') id: string) {
    return this.categoriesService.remove({ _id: id });
  }
}
