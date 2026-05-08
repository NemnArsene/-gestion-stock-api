import { Controller, Get, Post, Body, Patch, Param, Delete, Query, UseGuards, Req } from '@nestjs/common';
import { ShopService } from './shops.service';
import { JwtGuard } from '../auth/guard/jwt.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { Permission } from '../../infrastructures/security';
import { ShopAction } from './actions';
import { Request } from 'express';

@ApiTags('Shops')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('shops')
export class ShopsController {
  constructor(private readonly shopService: ShopService) {}

  @Post()
  create(@Req() req: any, @Body() createShopDto: any) {
    Permission.shopAuthorization(req.user, ShopAction.CREATE);
    return this.shopService.create(createShopDto);
  }

  @Get()
  findAll(@Req() req: any, @Query() query: any) {
    Permission.shopAuthorization(req.user, ShopAction.VIEW);
    return this.shopService.findAll(query);
  }

  @Get(':id')
  findOne(@Req() req: any, @Param('id') id: string) {
    Permission.shopAuthorization(req.user, ShopAction.VIEW);
    return this.shopService.findOne({ filter: { _id: id } });
  }

  @Patch(':id')
  update(@Req() req: any, @Param('id') id: string, @Body() updateShopDto: any) {
    Permission.shopAuthorization(req.user, ShopAction.UPDATE);
    return this.shopService.update({ _id: id }, updateShopDto);
  }

  @Delete(':id')
  remove(@Req() req: any, @Param('id') id: string) {
    Permission.shopAuthorization(req.user, ShopAction.DELETE);
    // Soft delete: deactivate instead of real delete
    return this.shopService.update({ _id: id }, { active: false });
  }
}
