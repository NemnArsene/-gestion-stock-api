import { Injectable } from '@nestjs/common';
import { User } from '../../../modules/users/entities';
import { AuthorizationInterface } from '../authorization.interface';
import { UserAction } from '../actions';
import { UserRole } from '../roles';

@Injectable()
export class UserAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      UserAction.CREATE,
      UserAction.UPDATE,
      UserAction.VIEW,
      UserAction.DELETE,
      UserAction.ENABLE,
      UserAction.DISABLE,
      UserAction.CHANGE_PASSWORD,
      UserAction.VALIDATE_USER
    ] as string[]).includes(permission) && user.enabled;
  }

  authorise(user: User, permission: string, subject?: any): boolean {
    const isAdminOrManager = user.role === UserRole.ADMIN || user.role === UserRole.MANAGER || user.category === 300 || user.category === 250;
    const isAdmin = user.role === UserRole.ADMIN || user.category === 300;

    if (permission === UserAction.UPDATE || permission === UserAction.VIEW) {
      if (subject && '_id' in subject) {
        return user._id?.toString() === subject._id?.toString() || isAdminOrManager;
      }
      return isAdminOrManager;
    }

    if (permission === UserAction.VALIDATE_USER) {
      return isAdminOrManager;
    }

    if (permission === UserAction.CHANGE_PASSWORD) {
      if (subject && '_id' in subject) {
        return user._id?.toString() === subject._id?.toString();
      }
      return false;
    }

    if (permission === UserAction.DELETE) {
      return isAdmin;
    }

    if (permission === UserAction.ENABLE || permission === UserAction.DISABLE) {
      return isAdminOrManager;
    }

    return isAdminOrManager;
  }
}