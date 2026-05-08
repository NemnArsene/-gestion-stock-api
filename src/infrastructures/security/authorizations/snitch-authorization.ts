import { Injectable } from '@nestjs/common';
import { User } from '../../../modules/users/entities';
import { AuthorizationInterface } from '../authorization.interface';
import { SnitchAction } from '../../../modules/snitchs/actions/snitch.actions';
import { UserRole } from '../roles';

@Injectable()
export class SnitchAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return Object.values(SnitchAction).includes(permission as SnitchAction) && user.enabled;
  }

  authorise(user: User, permission: string, subject?: any): boolean {
    const isAdmin = user.role === UserRole.ADMIN || user.category === 300;
    
    // Only admins can view or manage audit logs (snitchs)
    return isAdmin;
  }
}
