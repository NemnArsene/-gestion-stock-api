import { Injectable } from '@nestjs/common';
import { User } from '../../../modules/users/entities';
import { AuthorizationInterface } from '../authorization.interface';
import { ShopAction } from '../../../modules/shops/actions';
import { UserRole } from '../roles';

@Injectable()
export class ShopAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return Object.values(ShopAction).includes(permission as ShopAction) && user.enabled;
  }

  authorise(user: User, permission: string, subject?: any): boolean {
    const isAdmin = user.role === UserRole.ADMIN || user.category === 300;
    
    // Only admins can create, update or delete shops
    if ([ShopAction.CREATE, ShopAction.UPDATE, ShopAction.DELETE, ShopAction.TOGGLE_STATUS].includes(permission as ShopAction)) {
      return isAdmin;
    }

    // Everyone (enabled) can view shops
    if (permission === ShopAction.VIEW) {
      return true;
    }

    return isAdmin;
  }
}
