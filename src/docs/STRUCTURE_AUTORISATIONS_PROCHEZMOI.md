# Structure des Autorisations - ProcheZMoi API

## Vue d'ensemble du système d'autorisation

Le système d'autorisation de ProcheZMoi API est basé sur un pattern de **Authorization Interface** avec des implémentations spécifiques pour chaque module métier. Il utilise une approche granulaire avec des rôles, des actions et des vérifications contextuelles.

---

## Architecture générale

```
src/infrastructures/security/
├── permission.ts                    # Classe principale Permission
├── authorization.interface.ts       # Interface commune
├── index.ts                        # Exports principaux
├── roles/
│   ├── roles.ts                    # Énumération des rôles utilisateur
│   └── index.ts                    # Export des rôles
├── actions/
│   ├── actions.ts                  # Énumération des actions par module
│   └── index.ts                    # Export des actions
└── authorizations/
    ├── user-authorization.ts        # Autorisations utilisateurs
    ├── order-authorization.ts       # Autorisations commandes
    ├── payment-authorization.ts     # Autorisations paiements
    ├── schedule-authorization.ts    # Autorisations plannings
    └── switch-authorization.ts      # Autorisations système de switch
```

---

## 1. Interface commune (`authorization.interface.ts`)

### Définition de l'interface

```typescript
import { User } from '../../modules/users/entities';

export interface AuthorizationInterface {
  support(user: User, permission: string): boolean;
  authorise(user: User, permission: string, subject?: any): boolean;
}
```

### Méthodes de l'interface

- **`support(user, permission)`** : Vérifie si l'utilisateur peut potentiellement effectuer cette action
- **`authorise(user, permission, subject)`** : Vérifie si l'utilisateur est effectivement autorisé pour cette action sur ce sujet

---

## 2. Système de rôles (`roles/roles.ts`)

### Énumération des rôles

```typescript
export enum UserRole {
  ADMIN = 'ADMIN',
  CLIENT = 'CLIENT',
  MANAGER = 'MANAGER',
  TECHNICIAN = 'TECHNICIAN'
}

export enum TechnicianStatus {
  AVAILABLE = 'AVAILABLE',
  BUSY = 'BUSY',
  OFFLINE = 'OFFLINE'
}

export enum ServiceCategory {
  PLUMBING = 'PLUMBING',
  ELECTRICITY = 'ELECTRICITY',
  CLEANING = 'CLEANING',
  GARDENING = 'GARDENING',
  PAINTING = 'PAINTING',
  CARPENTRY = 'CARPENTRY',
  OTHER = 'OTHER'
}
```

### Types d'utilisateurs supportés

- **ADMIN** : Administrateur système - Accès complet
- **MANAGER** : Gestionnaire - Gestion des équipes et validation
- **TECHNICIAN** : Technicien - Exécution des services
- **CLIENT** : Client - Demande de services

---

## 3. Actions par module (`actions/actions.ts`)

### Actions utilisateurs

```typescript
export enum UserAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  VIEW = 'VIEW',
  DELETE = 'DELETE',
  ENABLE = 'ENABLE',
  DISABLE = 'DISABLE',
  CHANGE_PASSWORD = 'CHANGE_PASSWORD',
  VALIDATE_USER = 'VALIDATE_USER'
}
```

### Actions commandes

```typescript
export enum OrderAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  VIEW = 'VIEW',
  DELETE = 'DELETE',
  CANCEL = 'CANCEL',
  ASSIGN = 'ASSIGN',
  VALIDATE = 'VALIDATE',
  COMPLETE = 'COMPLETE',
  VIEW_EMPLOYEES = 'VIEW_EMPLOYEES'
}
```

### Actions paiements

```typescript
export enum PaymentAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  VIEW = 'VIEW',
  DELETE = 'DELETE',
  PROCESS = 'PROCESS',
  REFUND = 'REFUND',
  VALIDATE = 'VALIDATE',
  MY_ACCOUNT = 'MY_ACCOUNT',
  ORANGE_MONEY = 'ORANGE_MONEY',
  MOBILE_MONEY = 'MOBILE_MONEY',
  VISA = 'VISA',
  CREDIT = 'CREDIT'
}
```

### Actions plannings

```typescript
export enum ScheduleAction {
  CREATE = 'CREATE',
  UPDATE = 'UPDATE',
  VIEW = 'VIEW',
  DELETE = 'DELETE',
  ASSIGN = 'ASSIGN',
  CONFIRM = 'CONFIRM',
  COMPLETE = 'COMPLETE',
  CANCEL = 'CANCEL'
}
```

### Actions système de switch

```typescript
export enum SwitchAction {
  ENABLE = 'ENABLE',
  DISABLE = 'DISABLE',
  TOGGLE = 'TOGGLE'
}
```

---

## 4. Classe principale Permission (`permission.ts`)

### Structure de la classe

```typescript
@Injectable()
export class Permission {
  private static authorization: AuthorizationInterface;

  // Méthodes publiques pour chaque module
  static userAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(UserAuthorization);
    this.can(user, action, subject);
  }

  static orderAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(OrderAuthorization);
    this.can(user, action, subject);
  }

  static paymentAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(PaymentAuthorization);
    this.can(user, action, subject);
  }

  static scheduleAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(ScheduleAuthorization);
    this.can(user, action, subject);
  }

  static switchAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(SwitchAuthorization);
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
```

---

## 5. Implémentations spécifiques par module

### 5.1 User Authorization (`user-authorization.ts`)

```typescript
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
    if (permission === UserAction.UPDATE || permission === UserAction.VIEW) {
      if (subject && '_id' in subject) {
        return user._id.toString() === subject._id.toString() || 
               user.role === UserRole.ADMIN || 
               user.role === UserRole.MANAGER;
      }
      return user.role === UserRole.ADMIN || user.role === UserRole.MANAGER;
    }

    if (permission === UserAction.VALIDATE_USER) {
      return user.role === UserRole.ADMIN || user.role === UserRole.MANAGER;
    }

    if (permission === UserAction.CHANGE_PASSWORD) {
      if (subject && '_id' in subject) {
        return user._id.toString() === subject._id.toString();
      }
      return false;
    }

    if (permission === UserAction.DELETE) {
      return user.role === UserRole.ADMIN;
    }

    if (permission === UserAction.ENABLE || permission === UserAction.DISABLE) {
      return user.role === UserRole.ADMIN || user.role === UserRole.MANAGER;
    }

    return user.role === UserRole.ADMIN || user.role === UserRole.MANAGER;
  }
}
```

**Actions supportées :**
- `CREATE` : Créer un utilisateur
- `UPDATE` : Modifier un utilisateur
- `VIEW` : Consulter un utilisateur
- `DELETE` : Supprimer un utilisateur
- `ENABLE` : Activer un utilisateur
- `DISABLE` : Désactiver un utilisateur
- `CHANGE_PASSWORD` : Changer le mot de passe
- `VALIDATE_USER` : Valider un utilisateur

**Règles d'autorisation :**
- **UPDATE/VIEW** : Utilisateur peut modifier/voir ses propres données OU avoir rôle ADMIN/MANAGER
- **VALIDATE_USER** : Seuls les ADMIN et MANAGER peuvent valider
- **CHANGE_PASSWORD** : Utilisateur peut changer son propre mot de passe
- **DELETE** : Seuls les ADMIN peuvent supprimer
- **ENABLE/DISABLE** : ADMIN et MANAGER peuvent activer/désactiver
- **Autres actions** : Nécessitent rôle ADMIN ou MANAGER

### 5.2 Order Authorization (`order-authorization.ts`)

**Actions supportées :**
- `CREATE` : Créer une commande
- `UPDATE` : Modifier une commande
- `VIEW` : Consulter une commande
- `DELETE` : Supprimer une commande
- `CANCEL` : Annuler une commande
- `ASSIGN` : Assigner une commande
- `VALIDATE` : Valider une commande
- `COMPLETE` : Compléter une commande
- `VIEW_EMPLOYEES` : Consulter les employés

**Règles d'autorisation :**
- **VIEW** : ADMIN/MANAGER voient tout, CLIENTS voient leurs commandes, TECHNICIENS voient leurs assignations
- **CREATE** : CLIENTS, ADMIN, MANAGER peuvent créer
- **UPDATE** : ADMIN peuvent tout modifier, MANAGER peuvent modifier, CLIENTS leurs commandes en attente, TECHNICIENS leurs assignations
- **DELETE** : Seuls les ADMIN
- **ASSIGN/VALIDATE** : ADMIN et MANAGER
- **COMPLETE** : TECHNICIENS leurs assignations, ADMIN/MANAGER tout
- **CANCEL** : CLIENTS leurs commandes, ADMIN/MANAGER tout
- **VIEW_EMPLOYEES** : ADMIN et MANAGER

### 5.3 Payment Authorization (`payment-authorization.ts`)

**Actions supportées :**
- `CREATE` : Créer un paiement
- `UPDATE` : Modifier un paiement
- `VIEW` : Consulter un paiement
- `DELETE` : Supprimer un paiement
- `PROCESS` : Traiter un paiement
- `REFUND` : Rembourser un paiement
- `VALIDATE` : Valider un paiement
- `MY_ACCOUNT` : Paiement par compte
- `ORANGE_MONEY` : Paiement Orange Money
- `MOBILE_MONEY` : Paiement Mobile Money
- `VISA` : Paiement par carte Visa
- `CREDIT` : Paiement à crédit

**Règles d'autorisation :**
- **VIEW** : ADMIN/MANAGER voient tout, CLIENTS voient leurs paiements
- **CREATE** : CLIENTS, ADMIN, MANAGER peuvent créer
- **UPDATE** : ADMIN peuvent tout modifier, MANAGER les paiements en attente
- **DELETE** : Seuls les ADMIN
- **PROCESS/REFUND/VALIDATE** : ADMIN et MANAGER
- **Méthodes de paiement** : Utilisateurs activés
- **CREDIT** : Seuls les employés (TECHNICIAN, MANAGER, ADMIN)

### 5.4 Schedule Authorization (`schedule-authorization.ts`)

**Actions supportées :**
- `CREATE` : Créer un planning
- `UPDATE` : Modifier un planning
- `VIEW` : Consulter un planning
- `DELETE` : Supprimer un planning
- `ASSIGN` : Assigner un planning
- `CONFIRM` : Confirmer un planning
- `COMPLETE` : Compléter un planning
- `CANCEL` : Annuler un planning

**Règles d'autorisation :**
- **VIEW** : ADMIN/MANAGER voient tout, CLIENTS voient leurs plannings, TECHNICIENS voient leurs assignations
- **CREATE** : CLIENTS, ADMIN, MANAGER peuvent créer
- **UPDATE** : ADMIN peuvent tout modifier, MANAGER peuvent modifier, CLIENTS leurs plannings en attente, TECHNICIENS leurs assignations
- **DELETE** : Seuls les ADMIN
- **ASSIGN** : ADMIN et MANAGER
- **CONFIRM/COMPLETE** : TECHNICIENS leurs assignations, ADMIN/MANAGER tout
- **CANCEL** : CLIENTS leurs plannings, ADMIN/MANAGER tout

### 5.5 Switch Authorization (`switch-authorization.ts`)

**Actions supportées :**
- `ENABLE` : Activer une ressource
- `DISABLE` : Désactiver une ressource
- `TOGGLE` : Basculer l'état d'une ressource

**Règles d'autorisation :**
- **Toutes actions** : Seuls les ADMIN et MANAGER peuvent utiliser le système de switch

---

## 6. Utilisation dans les contrôleurs

### Pattern d'utilisation standard

```typescript
@Controller('users')
@UseGuards(JwtGuard)
export class UsersController {
  @Post()
  async create(@Body() createUserDto: CreateUserDto, @GetUser() user: User) {
    Permission.userAuthorization(user, UserAction.CREATE);
    return await this.usersService.create(createUserDto);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @GetUser() user: User) {
    const userToView = await this.usersService.findOne(id);
    Permission.userAuthorization(user, UserAction.VIEW, userToView);
    return userToView;
  }

  @Put(':id')
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
    @GetUser() user: User
  ) {
    const userToUpdate = await this.usersService.findOne(id);
    Permission.userAuthorization(user, UserAction.UPDATE, userToUpdate);
    return await this.usersService.update(id, updateUserDto);
  }
}
```

### Flux d'autorisation

1. **JwtGuard** : Vérification du token JWT
2. **@GetUser()** : Extraction de l'utilisateur depuis le token
3. **Permission.moduleAuthorization()** : Vérification des autorisations
4. **support()** : Vérification que l'action est supportée
5. **authorise()** : Vérification des règles d'autorisation
6. **Exception** : Si non autorisé, `ForbiddenException` est levée

---

## 7. Points d'intégration critiques

### 7.1 Gestion des erreurs
- **ForbiddenException** : Levée quand l'utilisateur n'est pas autorisé
- **Message personnalisé** : "Vous n'êtes pas autorisé à effectuer cette action"

### 7.2 Vérifications contextuelles
- **Subject** : Objet sur lequel porte l'action (ex: `{ _id: id }`)
- **Propriétaire** : Vérification que l'utilisateur est propriétaire de la ressource
- **Statut** : Vérification du statut de la ressource (ex: PENDING, COMPLETED)

### 7.3 Rôles et permissions
- **Rôles** : ADMIN, CLIENT, MANAGER, TECHNICIAN définis dans l'enum
- **Enabled** : Vérification que l'utilisateur est activé
- **Context** : Vérifications spécifiques selon le contexte métier

---

## 8. Matrice des permissions

| Action | ADMIN | MANAGER | TECHNICIAN | CLIENT |
|--------|-------|---------|------------|--------|
| **Users** | | | | |
| CREATE | ✅ | ✅ | ❌ | ❌ |
| VIEW | ✅ | ✅ | ❌ | ❌ |
| UPDATE | ✅ | ✅ | ❌ | ❌ |
| DELETE | ✅ | ❌ | ❌ | ❌ |
| ENABLE/DISABLE | ✅ | ✅ | ❌ | ❌ |
| **Orders** | | | | |
| CREATE | ✅ | ✅ | ❌ | ✅ |
| VIEW | ✅ | ✅ | Assignées | Propres |
| UPDATE | ✅ | ✅ | Assignées | En attente |
| DELETE | ✅ | ❌ | ❌ | ❌ |
| ASSIGN | ✅ | ✅ | ❌ | ❌ |
| VALIDATE | ✅ | ✅ | ❌ | ❌ |
| COMPLETE | ✅ | ✅ | Assignées | ❌ |
| CANCEL | ✅ | ✅ | ❌ | Propres |
| **Payments** | | | | |
| CREATE | ✅ | ✅ | ❌ | ✅ |
| VIEW | ✅ | ✅ | ❌ | Propres |
| UPDATE | ✅ | En attente | ❌ | ❌ |
| DELETE | ✅ | ❌ | ❌ | ❌ |
| PROCESS | ✅ | ✅ | ❌ | ❌ |
| REFUND | ✅ | ✅ | ❌ | ❌ |
| CREDIT | ✅ | ✅ | ✅ | ❌ |
| **Schedules** | | | | |
| CREATE | ✅ | ✅ | ❌ | ✅ |
| VIEW | ✅ | ✅ | Assignés | Propres |
| UPDATE | ✅ | ✅ | Assignés | En attente |
| DELETE | ✅ | ❌ | ❌ | ❌ |
| ASSIGN | ✅ | ✅ | ❌ | ❌ |
| CONFIRM | ✅ | ✅ | Assignés | ❌ |
| COMPLETE | ✅ | ✅ | Assignés | ❌ |
| CANCEL | ✅ | ✅ | ❌ | Propres |
| **Switch** | | | | |
| ENABLE | ✅ | ✅ | ❌ | ❌ |
| DISABLE | ✅ | ✅ | ❌ | ❌ |
| TOGGLE | ✅ | ✅ | ❌ | ❌ |

---

## 9. Recommandations pour l'implémentation

### 9.1 Structure à conserver
- **Interface commune** : Maintenir `AuthorizationInterface`
- **Pattern singleton** : Utiliser les classes d'autorisation comme singletons
- **Granularité** : Garder la séparation par module

### 9.2 Améliorations possibles
- **Cache des permissions** : Mettre en cache les vérifications fréquentes
- **Audit trail** : Logger toutes les tentatives d'autorisation
- **Permissions dynamiques** : Permettre la configuration en base de données
- **Tests unitaires** : Ajouter des tests pour chaque autorisation

### 9.3 Intégration avec JWT Guard
```typescript
@Injectable()
export class JwtGuard extends AuthGuard('jwt') {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const user = this.extractUserFromToken(request);
    request.user = user;
    return super.canActivate(context);
  }

  private extractUserFromToken(request: any): User {
    // Logique d'extraction de l'utilisateur depuis le token JWT
    // et conversion en objet User complet
  }
}
```

Cette architecture modulaire et granulaire permet une sécurité fine et une maintenance facile des autorisations dans l'API ProcheZMoi, en s'inspirant des meilleures pratiques de La Pasta API.
