import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserCategory } from '@gestion-stock-module/users/entities/user.entity';

@Injectable()
export class ShopGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) throw new ForbiddenException('Unauthenticated');

    // ADMIN bypasses all shop restrictions
    if (user.category === UserCategory.ADMIN) return true;

    // Inject the user's shop into the request for downstream use
    const requestedShop =
      request.params?.shop ||
      request.query?.shop ||
      request.body?.shop;

    if (requestedShop && requestedShop !== user.shop) {
      throw new ForbiddenException('Access denied: you cannot access data from another shop');
    }

    // If no shop in request, force-inject user's own shop
    if (!requestedShop && user.shop) {
      request.userShop = user.shop;
    } else {
      request.userShop = requestedShop || user.shop;
    }

    return true;
  }
}
