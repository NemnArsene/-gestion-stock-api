# Architecture ProcheZMoi - Version Entités

## Vue d'ensemble

L'API ProcheZMoi a été restructurée pour utiliser des **entités** au lieu de schémas MongoDB, avec un système de **switch** pour gérer l'activation/désactivation des entités sans suppression.

## Changements principaux

### 1. **Structure des modules**

Chaque module suit maintenant cette structure :

```
module-name/
├── entities/
│   ├── module-name.entity.ts    # Entité MongoDB avec propriété enabled
│   └── index.ts                 # Export de l'entité
├── dto/
│   ├── create-module-name.dto.ts    # DTO pour création
│   ├── update-module-name.dto.ts    # DTO pour mise à jour
│   └── index.ts                     # Export des DTOs
├── repository/
│   └── module-name.repository.ts    # Repository avec méthodes spécialisées
├── module-name.controller.ts        # Contrôleur REST
├── module-name.service.ts           # Service métier
└── module-name.module.ts            # Module NestJS
```

### 2. **Propriété `enabled`**

Toutes les entités ont maintenant une propriété `enabled: boolean` qui permet de :
- **Activer** une entité (`enabled: true`)
- **Désactiver** une entité (`enabled: false`)
- **Jamais supprimer** définitivement une entité

### 3. **Module Switch**

Nouveau module `src/modules/switch/` qui gère :
- **Historique** de toutes les actions d'activation/désactivation
- **Traçabilité** complète des changements d'état
- **Audit trail** pour chaque entité
- **Actions centralisées** : ENABLE, DISABLE, TOGGLE

## Entités créées

### 1. **User Entity**
```typescript
@Schema({ timestamps: true })
export class User extends Document {
  // ... propriétés existantes
  @Prop({ default: true })
  enabled: boolean;
}
```

### 2. **Order Entity**
```typescript
@Schema({ timestamps: true })
export class Order extends Document {
  // ... propriétés existantes
  @Prop({ default: true })
  enabled: boolean;
}
```

### 3. **Payment Entity**
```typescript
@Schema({ timestamps: true })
export class Payment extends Document {
  // ... propriétés existantes
  @Prop({ default: true })
  enabled: boolean;
}
```

### 4. **Schedule Entity**
```typescript
@Schema({ timestamps: true })
export class Schedule extends Document {
  // ... propriétés existantes
  @Prop({ default: true })
  enabled: boolean;
}
```

### 5. **Switch Entity**
```typescript
@Schema({ timestamps: true })
export class Switch extends Document {
  @Prop({ required: true, enum: SwitchType })
  type: SwitchType;

  @Prop({ type: Types.ObjectId, required: true })
  entityId: Types.ObjectId;

  @Prop({ required: true, enum: SwitchAction })
  action: SwitchAction;

  @Prop({ required: true })
  reason: string;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  performedBy: Types.ObjectId;

  @Prop({ default: true })
  enabled: boolean;
}
```

## DTOs séparés

### Create DTOs
- `CreateUserDto`
- `CreateOrderDto`
- `CreatePaymentDto`
- `CreateScheduleDto`
- `CreateSwitchDto`

### Update DTOs
- `UpdateUserDto`
- `UpdateOrderDto`
- `UpdatePaymentDto`
- `UpdateScheduleDto`
- `UpdateSwitchDto`

## Repositories mis à jour

Tous les repositories incluent maintenant :
- **Filtrage par `enabled: true`** par défaut
- **Méthodes spécialisées** : `findEnabled()`, `findDisabled()`
- **Méthodes d'activation** : `enableById()`, `disableById()`
- **Suppression des méthodes** `delete*` remplacées par `disable*`

## Services mis à jour

Tous les services incluent maintenant :
- **Méthodes d'activation** : `enable()`, `disable()`
- **Suppression des méthodes** `remove()` remplacées par `disable()`
- **Filtrage automatique** des entités désactivées

## Contrôleurs mis à jour

Nouveaux endpoints ajoutés :
- `PATCH /users/:id/enable` - Activer un utilisateur
- `PATCH /users/:id/disable` - Désactiver un utilisateur
- `GET /users/enabled` - Lister les utilisateurs activés
- `GET /users/disabled` - Lister les utilisateurs désactivés

## Module Switch

### Endpoints disponibles :
- `POST /switch` - Effectuer une action sur une entité
- `GET /switch` - Lister toutes les actions
- `GET /switch/entity/:type/:entityId` - Historique d'une entité
- `GET /switch/status/:type/:entityId` - Statut actuel d'une entité
- `POST /switch/toggle/:type/:entityId` - Basculer le statut d'une entité

### Types d'entités supportées :
- `USER` - Utilisateurs
- `ORDER` - Commandes
- `PAYMENT` - Paiements
- `SCHEDULE` - Créneaux
- `NOTIFICATION` - Notifications

### Actions disponibles :
- `ENABLE` - Activer une entité
- `DISABLE` - Désactiver une entité
- `TOGGLE` - Basculer le statut

## Avantages de cette architecture

### 1. **Pas de suppression définitive**
- Toutes les données sont conservées
- Possibilité de réactiver des entités
- Historique complet des actions

### 2. **Traçabilité complète**
- Qui a fait quoi et quand
- Raison de chaque action
- Audit trail complet

### 3. **Flexibilité**
- Activation/désactivation granulaire
- Actions centralisées via le module Switch
- Possibilité d'ajouter de nouveaux types d'entités

### 4. **Sécurité**
- Contrôle d'accès sur toutes les actions
- Permissions par rôle
- Logs d'audit automatiques

## Migration depuis l'ancienne architecture

### Étapes de migration :
1. **Sauvegarder** les données existantes
2. **Créer** les nouvelles entités avec `enabled: true` par défaut
3. **Migrer** les données vers les nouvelles entités
4. **Tester** les nouveaux endpoints
5. **Déployer** la nouvelle version

### Script de migration suggéré :
```typescript
// Exemple de migration pour les utilisateurs
async function migrateUsers() {
  const oldUsers = await oldUserModel.find({});
  
  for (const user of oldUsers) {
    await newUserModel.create({
      ...user.toObject(),
      enabled: true, // Tous les utilisateurs existants sont activés
    });
  }
}
```

## Configuration requise

### Variables d'environnement :
```env
# Configuration Switch
SWITCH_ENABLED=true
SWITCH_AUDIT_RETENTION_DAYS=365
```

### Index MongoDB recommandés :
```javascript
// Index pour les entités avec enabled
db.users.createIndex({ enabled: 1 })
db.orders.createIndex({ enabled: 1 })
db.payments.createIndex({ enabled: 1 })
db.schedules.createIndex({ enabled: 1 })

// Index pour le module Switch
db.switches.createIndex({ type: 1, entityId: 1 })
db.switches.createIndex({ performedBy: 1 })
db.switches.createIndex({ createdAt: -1 })
```

Cette nouvelle architecture garantit la **sécurité des données**, la **traçabilité complète** et la **flexibilité** dans la gestion des entités sans jamais perdre d'informations.

## 📁 Structure finale des modules

```
src/modules/
├── users/
│   ├── entities/
│   │   ├── user.entity.ts
│   │   └── index.ts
│   ├── dto/
│   │   ├── create-user.dto.ts
│   │   ├── update-user.dto.ts
│   │   └── index.ts
│   ├── repository/
│   │   └── user.repository.ts
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── switch/
│   ├── entities/
│   │   ├── switch.entity.ts
│   │   └── index.ts
│   ├── dto/
│   │   ├── create-switch.dto.ts
│   │   ├── update-switch.dto.ts
│   │   └── index.ts
│   ├── repository/
│   │   └── switch.repository.ts
│   ├── switch.controller.ts
│   ├── switch.service.ts
│   └── switch.module.ts
└── ... (autres modules avec la même structure)
```
