# Structure des Autorisations - La Pasta API

## Vue d'ensemble du système d'autorisation

Le système d'autorisation de La Pasta API est basé sur un pattern de **Authorization Interface** avec des implémentations spécifiques pour chaque module métier. Il utilise une approche granulaire avec des rôles, des actions et des vérifications contextuelles.

---

## Architecture générale

```
src/infrastructures/security/
├── permission.ts                    # Classe principale Permission
├── index.ts                         # Exports principaux
├── roles/
│   ├── roles.ts                    # Énumération des rôles utilisateur
│   └── index.ts                    # Export des rôles
└── authorizations/
    ├── authorization.interface.ts    # Interface commune
    ├── index.ts                    # Exports de toutes les autorisations
    ├── user-authorization.ts        # Autorisations utilisateurs
    ├── company-authorization.ts     # Autorisations entreprises
    ├── order-authorization.ts       # Autorisations commandes
    ├── payment-authorization.ts     # Autorisations paiements
    ├── product-authorization.ts     # Autorisations produits
    ├── category-authorization.ts    # Autorisations catégories
    ├── faq-authorization.ts         # Autorisations FAQ
    ├── logo-authorization.ts        # Autorisations logos
    ├── order-items-authorization.ts # Autorisations éléments commande
    └── ... (30+ autres modules)
```

---

## 1. Interface commune (`authorization.interface.ts`)

### Définition de l'interface

```typescript
import { BaseUser, User } from "src/modules/users/entities";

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
  ADMIN = 'admin',
  CLIENT = 'client',
  MANAGER = 'manager'
}
```

### Types d'utilisateurs supportés

- **ADMIN** : Administrateur système
- **CLIENT** : Client/Utilisateur final
- **MANAGER** : Gestionnaire/Commercial

---

## 3. Classe principale Permission (`permission.ts`)

### Structure de la classe

```typescript
export class Permission {
  private static authorization: AuthorizationInterface;

  // Méthodes publiques pour chaque module
  static userAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(UserAuthorizationInstance);
    this.can(user, action, subject);
  }

  static companyAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(CompnayAuthorizationInstance);
    this.can(user, action, subject);
  }

  static orderAuthorization(user: User, action: string, subject?: any) {
    this.defineAuthorization(OrderAuthorizationInstance);
    this.can(user, action, subject);
  }

  // ... 30+ autres méthodes pour chaque module

  // Méthodes privées
  private static can(user: User, action: string, subject: any) {
    const support = this.authorization.support(user, action);
    const authorise = this.authorization.authorise(user, action, subject);
    if (!support || !authorise) {
      throw new ForbiddenException(t('error.NOT_AUTHORIZE'));
    }
  }

  private static defineAuthorization(authorization: AuthorizationInterface) {
    this.authorization = authorization;
  }
}
```

### Méthodes disponibles par module

| Module | Méthode | Instance |
|--------|---------|----------|
| **Users** | `userAuthorization` | `UserAuthorizationInstance` |
| **Companies** | `companyAuthorization` | `CompnayAuthorizationInstance` |
| **Orders** | `orderAuthorization` | `OrderAuthorizationInstance` |
| **Payments** | `paymentAuthorization` | `PaymentAuthorizationInstance` |
| **Products** | `productAuthorization` | `ProductAuthorizationInstance` |
| **Categories** | `categoryAuthorization` | `CategoryAuthorizationInstance` |
| **FAQ** | `faqAuthorization` | `FaqAuthorizationInstance` |
| **Logo** | `logoAuthorization` | `LogoAuthorizationInstance` |
| **Order Items** | `orderItemsAuthorization` | `OrderItemsAuthorizationInstance` |
| **Prices** | `priceAuthorization` | `PriceAuthorizationInstance` |
| **Units** | `unitAuthorization` | `UnitAuthorizationInstance` |
| **Stores** | `storeAuthorization` | `StoreAuthorizationInstance` |
| **Packaging** | `packagingAuthorization` | `PackagingAuthorizationInstance` |
| **Shipping** | `shippingAuthorization` | `ShippingAuthorizationInstance` |
| **Location** | `locationAuthorization` | `LocationAuthorizationInstance` |
| **Technical** | `technicalAuthorization` | `TechnicalAuthorizationInstance` |
| **Feedback** | `feedbackAuthorization` | `FeedbackAuthorizationInstance` |
| **Items** | `itemsAuthorization` | `ItemsAuthorizationInstance` |
| **Scanner Data** | `scannerDataAuthorization` | `ScannerDataAuthorizationInstance` |
| **Order Supplier** | `orderSupplierAuthorization` | `orderSupplierAuthorizationInstance` |
| **QR Code** | `qrCodeAuthorization` | `QrCodeAuthorizationInstance` |
| **Promo Code** | `promoCodeAuthorization` | `PromoCodeAuthorizationInstance` |
| **Reload Balance** | `ReloadBalanceAuthorization` | `ReloadBalanceAuthorizationInstance` |
| **Others Menu** | `MenuOthersAuthorization` | `OthersMenuAuthorizationInstance` |
| **Reporting** | `ReportingAuthorization` | `ReportingAuthorizationInstance` |
| **Whole Sale** | `wholeSaleAuthorization` | `WholeSaleAuthorizationInstance` |

---

## 4. Implémentations spécifiques par module

### 4.1 User Authorization (`user-authorization.ts`)

```typescript
export class UserAuthorization implements AuthorizationInterface {
  CORDO_RH = 101;
  DRH = 102;

  support(user: User, permission: string): boolean {
    return ([
      UserAction.CREATE,
      UserAction.UPDATE,
      UserAction.VIEW,
      UserAction.CHANGE_PASSWORD,
      UserAction.VALIDATE_USER] as string[])
      .includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string, subject?: any): boolean {
    if (permission == UserAction.UPDATE || permission == UserAction.VIEW) {
      if (subject && '_id' in subject) 
        return user._id.toString() == subject._id || 
               user.roles.includes(UserRole.CLIENT) || 
               user.roles.includes(UserRole.BACKOFFICE);
      return user.roles.includes(UserRole.CLIENT) || user.roles.includes(UserRole.BACKOFFICE);
    }

    if (permission == UserAction.VALIDATE_USER && 'employeeType' in user) {
      return user.employeeType === this.CORDO_RH || user.employeeType === this.DRH;
    }

    return user.roles.includes(UserRole.CLIENT) || user.roles.includes(UserRole.BACKOFFICE);
  }
}

export const UserAuthorizationInstance = new UserAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer un utilisateur
- `UPDATE` : Modifier un utilisateur
- `VIEW` : Consulter un utilisateur
- `CHANGE_PASSWORD` : Changer le mot de passe
- `VALIDATE_USER` : Valider un utilisateur

**Règles d'autorisation :**
- **UPDATE/VIEW** : Utilisateur peut modifier/voir ses propres données OU avoir rôle CLIENT/BACKOFFICE
- **VALIDATE_USER** : Seuls les employés CORDO_RH (101) ou DRH (102) peuvent valider
- **Autres actions** : Nécessitent rôle CLIENT ou BACKOFFICE

### 4.2 Company Authorization (`company-authorization.ts`)

```typescript
export class CompanyAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      CompanyAction.CREATE,
      CompanyAction.UPDATE,
      CompanyAction.VIEW,
      CompanyAction.VIEW_USERS,
      CompanyAction.ADD_USER] as string[])
      .includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string, subject: any): boolean {
    if (permission == CompanyAction.VIEW) return user.enable === true;

    if (permission == CompanyAction.UPDATE && 'company' in user && '_id' in subject)
      return user.company._id.toString() == subject._id;

    return user.roles.includes(UserRole.BACKOFFICE);
  }
}

export const CompnayAuthorizationInstance = new CompanyAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer une entreprise
- `UPDATE` : Modifier une entreprise
- `VIEW` : Consulter une entreprise
- `VIEW_USERS` : Consulter les utilisateurs d'une entreprise
- `ADD_USER` : Ajouter un utilisateur à une entreprise

**Règles d'autorisation :**
- **VIEW** : Tout utilisateur activé peut consulter
- **UPDATE** : Utilisateur peut modifier sa propre entreprise
- **Autres actions** : Nécessitent rôle BACKOFFICE

### 4.3 Order Authorization (`order-authorization.ts`)

```typescript
export class OrderAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      OrderAction.CREATE,
      OrderAction.UPDATE,
      OrderAction.VIEW,
      OrderAction.DELETE,
      OrderAction.CANCEL,
      OrderAction.INIT,
      OrderAction.PLAN,
      OrderAction.VALIDATE,
      OrderAction.VIEW_EMPLOYEES,
    ] as string[])
    .includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    if (permission == OrderAction.VIEW)
      return user.roles.includes(UserRole.BACKOFFICE) || user.roles.includes(UserRole.CLIENT);

    if (permission == OrderAction.VALIDATE)
      return ('isRetired' in user && 
              (user.employeeType === EmployeeType.CORDO_RH || user.employeeType === EmployeeType.DRH)) ||
             user.category === UserCategory.Administrator || 
             user.category === UserCategory.Commercial;

    return user.enable;
  }
}

export const OrderAuthorizationInstance = new OrderAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer une commande
- `UPDATE` : Modifier une commande
- `VIEW` : Consulter une commande
- `DELETE` : Supprimer une commande
- `CANCEL` : Annuler une commande
- `INIT` : Initialiser une commande
- `PLAN` : Planifier une commande
- `VALIDATE` : Valider une commande
- `VIEW_EMPLOYEES` : Consulter les employés

**Règles d'autorisation :**
- **VIEW** : Rôles BACKOFFICE ou CLIENT
- **VALIDATE** : Employés CORDO_RH/DRH OU Administrateurs/Commerciaux
- **Autres actions** : Utilisateur activé

### 4.4 Payment Authorization (`payment-authorization.ts`)

```typescript
class PaymentAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      PaymentAction.MY_ACCOUNT,
      PaymentAction.AFRILAND,
      PaymentAction.ORANGE_MONEY,
      PaymentAction.MOBILE_MONEY,
      PaymentAction.VISA,
      PaymentAction.EXPRESS_EXCHANGE,
      PaymentAction.CREDIT,
      PaymentAction.LOW_BALANCE,
      PaymentAction.M2U
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string, subject?: any): boolean {
    if (permission == PaymentAction.AFRILAND) return user.afrilandKey != null;
    if (permission == PaymentAction.CREDIT) return user.category === UserCategory.EmployeeEntity;
    if (permission == PaymentAction.LOW_BALANCE) return ('company' in user);
    if (permission == PaymentAction.EXPRESS_EXCHANGE) return ('company' in user);

    return user.enable === true;
  }
}

export const PaymentAuthorizationInstance = new PaymentAuthorization();
```

**Actions supportées :**
- `MY_ACCOUNT` : Paiement par compte
- `AFRILAND` : Paiement Afriland
- `ORANGE_MONEY` : Paiement Orange Money
- `MOBILE_MONEY` : Paiement Mobile Money
- `VISA` : Paiement par carte Visa
- `EXPRESS_EXCHANGE` : Paiement Express Exchange
- `CREDIT` : Paiement à crédit
- `LOW_BALANCE` : Paiement solde faible
- `M2U` : Paiement M2U

**Règles d'autorisation :**
- **AFRILAND** : Utilisateur doit avoir une clé Afriland
- **CREDIT** : Seuls les employés peuvent payer à crédit
- **LOW_BALANCE** : Utilisateur doit appartenir à une entreprise
- **EXPRESS_EXCHANGE** : Utilisateur doit appartenir à une entreprise
- **Autres** : Utilisateur activé

### 4.5 Product Authorization (`product-authorization.ts`)

```typescript
class ProductAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      ProductAction.CREATE,
      ProductAction.DELETE,
      ProductAction.UPDATE,
      ProductAction.VIEW
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    if (permission == ProductAction.VIEW) return user.enable === true;
    return user.roles.includes(UserRole.BACKOFFICE);
  }
}

export const ProductAuthorizationInstance = new ProductAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer un produit
- `DELETE` : Supprimer un produit
- `UPDATE` : Modifier un produit
- `VIEW` : Consulter un produit

**Règles d'autorisation :**
- **VIEW** : Tout utilisateur activé
- **Autres actions** : Rôle BACKOFFICE requis

### 4.6 Category Authorization (`category-authorization.ts`)

```typescript
class CategoryAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      CategoryAction.CREATE,
      CategoryAction.DELETE,
      CategoryAction.UPDATE,
      CategoryAction.VIEW
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    return user.roles.includes(UserRole.BACKOFFICE);
  }
}

export const CategoryAuthorizationInstance = new CategoryAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer une catégorie
- `DELETE` : Supprimer une catégorie
- `UPDATE` : Modifier une catégorie
- `VIEW` : Consulter une catégorie

**Règles d'autorisation :**
- **Toutes actions** : Rôle BACKOFFICE requis

### 4.7 FAQ Authorization (`faq-authorization.ts`)

```typescript
class FaqAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      FaqAction.CREATE,
      FaqAction.DELETE,
      FaqAction.UPDATE,
      FaqAction.VIEW
    ] as string[]).includes(permission) && user?.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    if (!user.enable) return false;
    return user.roles.includes(UserRole.BACKOFFICE) || user.roles.includes(UserRole.CLIENT);
  }
}

export const FaqAuthorizationInstance = new FaqAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer une FAQ
- `DELETE` : Supprimer une FAQ
- `UPDATE` : Modifier une FAQ
- `VIEW` : Consulter une FAQ

**Règles d'autorisation :**
- **Toutes actions** : Utilisateur activé avec rôle BACKOFFICE ou CLIENT

### 4.8 Logo Authorization (`logo-authorization.ts`)

```typescript
class LogoAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      LogoAction.CREATE,
      LogoAction.DELETE,
      LogoAction.UPDATE,
      LogoAction.VIEW
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    if (permission == LogoAction.VIEW) return user.enable === true;
    return user.roles.includes(UserRole.BACKOFFICE) || user.roles.includes(UserRole.CLIENT);
  }
}

export const LogoAuthorizationInstance = new LogoAuthorization();
```

**Actions supportées :**
- `CREATE` : Créer un logo
- `DELETE` : Supprimer un logo
- `UPDATE` : Modifier un logo
- `VIEW` : Consulter un logo

**Règles d'autorisation :**
- **VIEW** : Tout utilisateur activé
- **Autres actions** : Rôles BACKOFFICE ou CLIENT

### 4.9 Order Items Authorization (`order-items-authorization.ts`)

```typescript
class OrderItemsAuthorization implements AuthorizationInterface {
  support(user: User, permission: string): boolean {
    return ([
      OrderItemsAction.DELETE,
      OrderItemsAction.CREATE,
      OrderItemsAction.UPDATE,
      OrderItemsAction.VIEW
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  authorise(user: User, permission: string): boolean {
    if (permission == OrderItemsAction.VIEW) return user.enable === true;
    return user.roles.includes(UserRole.BACKOFFICE) || user.roles.includes(UserRole.CLIENT);
  }
}

export const OrderItemsAuthorizationInstance = new OrderItemsAuthorization();
```

**Actions supportées :**
- `DELETE` : Supprimer un élément de commande
- `CREATE` : Créer un élément de commande
- `UPDATE` : Modifier un élément de commande
- `VIEW` : Consulter un élément de commande

**Règles d'autorisation :**
- **VIEW** : Tout utilisateur activé
- **Autres actions** : Rôles BACKOFFICE ou CLIENT

---

## 5. Pattern commun des autorisations

### Structure standard d'un fichier d'autorisation

```typescript
import { User, UserRole } from '@la-pasta-module/users';
import { AuthorizationInterface } from './authorization.interface';
import { ModuleAction } from '@la-pasta-module/module/actions';

class ModuleAuthorization implements AuthorizationInterface {
  // 1. Méthode support - vérifie si l'action est supportée
  support(user: User, permission: string): boolean {
    return ([
      ModuleAction.CREATE,
      ModuleAction.UPDATE,
      ModuleAction.VIEW,
      ModuleAction.DELETE
    ] as string[]).includes(permission) && user.authorizations.includes(permission);
  }

  // 2. Méthode authorise - vérifie les règles d'autorisation
  authorise(user: User, permission: string, subject?: any): boolean {
    // Règles spécifiques selon l'action
    if (permission == ModuleAction.VIEW) return user.enable === true;
    
    // Règles générales
    return user.roles.includes(UserRole.BACKOFFICE);
  }
}

// 3. Export de l'instance singleton
export const ModuleAuthorizationInstance = new ModuleAuthorization();
```

### Actions communes par module

| Action | Description | Pattern d'autorisation |
|--------|-------------|------------------------|
| `CREATE` | Créer une ressource | BACKOFFICE généralement |
| `UPDATE` | Modifier une ressource | BACKOFFICE ou propriétaire |
| `VIEW` | Consulter une ressource | Utilisateur activé |
| `DELETE` | Supprimer une ressource | BACKOFFICE généralement |

---

## 6. Utilisation dans les contrôleurs

### Pattern d'utilisation standard

```typescript
@Controller('module')
export class ModuleController {
  @UseGuards(JwtGuard)
  @Post()
  async create(@Body() createDto: CreateDto) {
    Permission.moduleAuthorization(getUser(), ModuleAction.CREATE);
    return await this.moduleService.create(createDto);
  }

  @UseGuards(JwtGuard)
  @Get(':id')
  async findOne(@Param('id') id: string) {
    Permission.moduleAuthorization(getUser(), ModuleAction.VIEW, { _id: id });
    return await this.moduleService.findOne(id);
  }

  @UseGuards(JwtGuard)
  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDto: UpdateDto) {
    Permission.moduleAuthorization(getUser(), ModuleAction.UPDATE, { _id: id });
    return await this.moduleService.update(id, updateDto);
  }
}
```

### Flux d'autorisation

1. **JwtGuard** : Vérification du token JWT
2. **getUser()** : Extraction de l'utilisateur depuis le token
3. **Permission.moduleAuthorization()** : Vérification des autorisations
4. **support()** : Vérification que l'action est supportée
5. **authorise()** : Vérification des règles d'autorisation
6. **Exception** : Si non autorisé, `ForbiddenException` est levée

---

## 7. Points d'intégration critiques

### 7.1 Gestion des erreurs
- **ForbiddenException** : Levée quand l'utilisateur n'est pas autorisé
- **Message traduit** : `t('error.NOT_AUTHORIZE')` pour l'internationalisation

### 7.2 Vérifications contextuelles
- **Subject** : Objet sur lequel porte l'action (ex: `{ _id: id }`)
- **Propriétaire** : Vérification que l'utilisateur est propriétaire de la ressource
- **Entreprise** : Vérification d'appartenance à une entreprise

### 7.3 Rôles et permissions
- **Rôles** : ADMIN, CLIENT, MANAGER définis dans l'enum
- **Authorizations** : Liste des permissions dans l'objet utilisateur
- **EmployeeType** : Types d'employés pour des autorisations spéciales

---

## 8. Recommandations pour migration

### 8.1 Structure à conserver
- **Interface commune** : Maintenir `AuthorizationInterface`
- **Pattern singleton** : Conserver les instances d'autorisation
- **Granularité** : Garder la séparation par module

### 8.2 Améliorations possibles
- **Cache des permissions** : Mettre en cache les vérifications fréquentes
- **Audit trail** : Logger toutes les tentatives d'autorisation
- **Permissions dynamiques** : Permettre la configuration en base de données
- **Tests unitaires** : Ajouter des tests pour chaque autorisation

### 8.3 Migration vers une autre application
1. **Copier l'interface** : `AuthorizationInterface`
2. **Adapter les rôles** : Modifier `UserRole` selon les besoins
3. **Implémenter les modules** : Créer les autorisations pour chaque module métier
4. **Intégrer Permission** : Adapter la classe `Permission` au nouveau contexte
5. **Tester** : Vérifier chaque autorisation avec différents utilisateurs

Cette architecture modulaire et granulaire permet une sécurité fine et une maintenance facile des autorisations dans l'API La Pasta Core.
