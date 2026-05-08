import { Injectable, ForbiddenException } from '@nestjs/common';
import { User } from '../../modules/users/entities';
import { AuthorizationInterface } from './authorization.interface';
import { UserAuthorization } from './authorizations/user-authorization';
import { ShopAuthorization } from './authorizations/shop-authorization';
import { SnitchAuthorization } from './authorizations/snitch-authorization';

@Injectable()
export class Permission {
    private static authorization: AuthorizationInterface;

    // Méthodes publiques pour chaque module
    static userAuthorization(user: User, action: string, subject?: any) {
        this.defineAuthorization(UserAuthorization);
        this.can(user, action, subject);
    }

    static shopAuthorization(user: User, action: string, subject?: any) {
        this.defineAuthorization(ShopAuthorization);
        this.can(user, action, subject);
    }

    static snitchAuthorization(user: User, action: string, subject?: any) {
        this.defineAuthorization(SnitchAuthorization);
        this.can(user, action, subject);
    }

    // Méthodes privées
    private static can(user: User, action: string, subject: any) {
        const support = this.authorization.support(user, action);
        const authorise = this.authorization.authorise(user, action, subject);
        if (!support || !authorise) {
            throw new ForbiddenException('Vous n\'êtes pas autorisé à effectuer cette action');
        }
    }

    private static defineAuthorization(authorization: new () => AuthorizationInterface) {
        this.authorization = new authorization();
    }
}
