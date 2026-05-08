import { applyDecorators, UseGuards } from '@nestjs/common';
import { ApiBearerAuth } from '@nestjs/swagger';
import { JwtGuard } from '../../modules/auth/guard/jwt.guard';
import { ShopGuard } from '../../modules/auth/guard/shop.guard';

/**
 * Décorateur composé — §5.2 de l'audit.
 * Combine JwtGuard + ShopGuard + @ApiBearerAuth() en un seul décorateur.
 *
 * @example
 * @ShopProtected()
 * @Get('products')
 * findAll() { ... }
 */
export const ShopProtected = (): ClassDecorator & MethodDecorator =>
  applyDecorators(UseGuards(JwtGuard, ShopGuard), ApiBearerAuth());
