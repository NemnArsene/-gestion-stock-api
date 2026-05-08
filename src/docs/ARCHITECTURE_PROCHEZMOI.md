# Architecture de l'API ProcheZMoi

## Vue d'ensemble

L'API ProcheZMoi est une application NestJS qui gère une plateforme de services à domicile. Elle utilise MongoDB comme base de données principale et implémente une architecture modulaire avec des patterns de sécurité robustes, inspirée de l'architecture La Pasta API.

## Technologies utilisées

- **Framework**: NestJS v10.3.0
- **Base de données**: MongoDB avec Mongoose
- **Authentification**: JWT avec Passport
- **Documentation**: Swagger/OpenAPI
- **Validation**: Class-validator
- **Internationalisation**: Service I18n personnalisé
- **Sécurité**: Guards et permissions personnalisés

## Structure générale du projet

```
src/
├── app.module.ts              # Module principal de l'application
├── main.ts                    # Point d'entrée de l'application
├── common/                    # Modules communs et utilitaires
│   ├── enums/                 # Énumérations
│   ├── guards/                # Guards de sécurité
│   ├── interceptors/          # Intercepteurs
│   ├── interfaces/            # Interfaces TypeScript
│   ├── permissions/           # Système de permissions
│   ├── repositories/          # Repositories de base
│   ├── services/              # Services de base
│   └── utils/                 # Utilitaires
├── database/                  # Configuration de la base de données
├── env/                       # Configuration par environnement
├── i18n/                      # Fichiers de traduction
└── modules/                   # Modules métier de l'application
    ├── auth/                  # Module d'authentification
    ├── users/                 # Module de gestion des utilisateurs
    ├── orders/                # Module de gestion des commandes
    ├── payments/              # Module de gestion des paiements
    ├── schedules/             # Module de gestion des créneaux
    ├── notifications/         # Module de notifications
    └── switch/                # Module de gestion des états
```

## Architecture des modules

### Pattern général des modules

Chaque module suit une structure standardisée :

```
module-name/
├── module-name.controller.ts    # Contrôleur REST
├── module-name.service.ts      # Logique métier
├── module-name.module.ts        # Configuration du module
├── dto/                        # Data Transfer Objects
├── schemas/                    # Schémas MongoDB
├── repository/                 # Couche d'accès aux données
└── actions/                    # Actions d'autorisation (optionnel)
```

### Modules principaux

#### 1. **Auth Module** (`src/modules/auth/`)
- **Responsabilité**: Authentification et autorisation des utilisateurs
- **Routes principales**:
  - `POST /auth/login` - Connexion utilisateur
  - `POST /auth/register` - Inscription utilisateur

#### 2. **Users Module** (`src/modules/users/`)
- **Responsabilité**: Gestion des utilisateurs et techniciens
- **Routes principales**:
  - `POST /users` - Créer un utilisateur
  - `GET /users` - Lister les utilisateurs
  - `GET /users/:id` - Obtenir un utilisateur
  - `PATCH /users/:id` - Modifier un utilisateur
  - `GET /users/technicians` - Lister les techniciens
  - `PATCH /users/:id/technician-profile` - Modifier profil technicien
  - `PATCH /users/:id/enable` - Activer un utilisateur
  - `PATCH /users/:id/disable` - Désactiver un utilisateur

#### 3. **Orders Module** (`src/modules/orders/`)
- **Responsabilité**: Gestion des commandes de services
- **Routes principales**:
  - `POST /orders` - Créer une commande
  - `GET /orders` - Lister les commandes
  - `GET /orders/:id` - Obtenir une commande
  - `PATCH /orders/:id` - Modifier une commande
  - `PATCH /orders/:id/assign` - Assigner un technicien

#### 4. **Payments Module** (`src/modules/payments/`)
- **Responsabilité**: Gestion des paiements
- **Routes principales**:
  - `POST /payments` - Créer un paiement
  - `GET /payments` - Lister les paiements
  - `PATCH /payments/:id` - Modifier un paiement
  - `POST /payments/:id/process` - Traiter un paiement

#### 5. **Schedules Module** (`src/modules/schedules/`)
- **Responsabilité**: Gestion des créneaux de disponibilité
- **Routes principales**:
  - `POST /schedules` - Créer des créneaux
  - `GET /schedules` - Lister les créneaux
  - `PATCH /schedules/:id` - Modifier un créneau
  - `POST /schedules/:id/book` - Réserver un créneau

#### 6. **Switch Module** (`src/modules/switch/`)
- **Responsabilité**: Gestion des états d'activation/désactivation
- **Routes principales**:
  - `POST /switch` - Effectuer une action sur une entité
  - `GET /switch` - Lister toutes les actions
  - `GET /switch/entity/:type/:entityId` - Historique d'une entité
  - `GET /switch/status/:type/:entityId` - Statut actuel d'une entité
  - `POST /switch/toggle/:type/:entityId` - Basculer le statut d'une entité

## Patterns de contrôleurs

### Structure standard d'un contrôleur

```typescript
@ApiTags('ModuleName')
@Controller('module-name')
@UseGuards(JwtGuard)
@ApiBearerAuth()
export class ModuleController {
  constructor(private readonly moduleService: ModuleService) {}

  @Post()
  async create(@Body() createDto: CreateDto, @Request() req: Request) {
    Permission.moduleAuthorization(getUser(req), ModuleAction.CREATE);
    const data = await this.moduleService.create(createDto);
    return setResponseController(data);
  }

  @Get()
  async findAll(@Query() query: QueryFilter, @Request() req: Request) {
    Permission.moduleAuthorization(getUser(req), ModuleAction.VIEW);
    const data = await this.moduleService.findAll(query);
    return setResponseController(data);
  }

  @Get(':id')
  async findOne(@Param('id') id: string, @Request() req: Request) {
    Permission.moduleAuthorization(getUser(req), ModuleAction.VIEW);
    const data = await this.moduleService.findOne(id);
    return setResponseController(data);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateDto: UpdateDto, @Request() req: Request) {
    Permission.moduleAuthorization(getUser(req), ModuleAction.UPDATE, id);
    const data = await this.moduleService.update(id, updateDto);
    return setResponseController(data);
  }
}
```

## Patterns de services

### Structure standard d'un service

```typescript
@Injectable()
export class ModuleService extends BaseService<ModuleEntity> {
  constructor(
    private readonly moduleRepository: ModuleRepository,
    @InjectModel(ModuleEntity.name) moduleModel: Model<ModuleEntity>
  ) {
    super(moduleModel);
  }

  async create(createDto: CreateDto) {
    await this.verifyDataExists(createDto);
    const result = await this.moduleRepository.create(createDto);
    return setResponseController(result, 'Créé avec succès');
  }

  async findAll(query: QueryFilter) {
    const data = await this.moduleRepository.findMany(query.filter || {}, {
      sort: query.sort,
      limit: query.limit,
      skip: query.page ? (query.page - 1) * (query.limit || 10) : 0,
    });
    const total = await this.moduleRepository.count(query.filter || {});
    return setResponseController(data, undefined, {
      total,
      page: query.page || 1,
      limit: query.limit || 10,
    });
  }

  protected async verifyDataExists(data: CreateDto): Promise<void> {
    // Validation des dépendances
  }
}
```

### Héritage de BaseService

Tous les services héritent de `BaseService` qui fournit :
- Méthodes CRUD de base (`create`, `find`, `findOne`, `update`, `delete`)
- Gestion des erreurs
- Formatage des réponses
- Validation des données

## Système d'autorisation

### Permission System

Chaque action est protégée par un système de permissions :

```typescript
// Dans le contrôleur
Permission.moduleAuthorization(getUser(req), ModuleAction.CREATE);

// Actions disponibles par module
enum ModuleAction {
  CREATE = 'CREATE',
  VIEW = 'VIEW',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE',
  VALIDATE = 'VALIDATE',
  REJECT = 'REJECT',
  CANCEL = 'CANCEL',
  APPROVE = 'APPROVE',
  ASSIGN = 'ASSIGN',
  COMPLETE = 'COMPLETE',
}
```

### Guards utilisés

- `JwtGuard` - Vérification du token JWT
- `Permission` - Vérification des autorisations utilisateur

## Gestion des données

### QueryFilter Pattern

Tous les endpoints de liste utilisent un pattern `QueryFilter` :

```typescript
interface QueryFilter {
  page?: number;
  limit?: number;
  sort?: string;
  filter?: any;
  projection?: any;
  keyForFilters?: string;
}
```

### Réponses standardisées

Toutes les réponses utilisent `setResponseController()` :

```typescript
{
  status: HttpStatus.OK,
  data: any,
  message?: string,
  total?: number,
  page?: number,
  limit?: number
}
```

## Configuration

### Environnements

- `app.config.ts` - Configuration générale
- `database.config.ts` - Configuration base de données
- `auth.config.ts` - Configuration authentification

### Variables principales

- `port` - Port d'écoute
- `basePath` - Préfixe des routes
- `env` - Environnement actuel
- Configuration base de données MongoDB
- Configuration JWT
- Configuration CORS

## Documentation API

### Swagger

L'API expose une documentation Swagger à l'endpoint `/api` avec :
- Description des endpoints
- Schémas des DTOs
- Exemples de requêtes/réponses
- Authentification JWT

### Internationalisation

Support multilingue avec :
- Français (langue par défaut)
- Anglais
- Messages d'erreur traduits
- Validation traduite

## Logging et monitoring

### Intercepteurs

- `LoggingInterceptor` - Logs des requêtes HTTP
- `ResponseInterceptor` - Formatage des réponses

## Sécurité

### Headers de sécurité

- CORS configuré
- Protection contre les attaques XSS
- Validation automatique des entrées

### Validation

- Class-validator pour la validation des DTOs
- Validation automatique des entrées
- Messages d'erreur traduits
- Transformation automatique des types

## Scripts et utilitaires

### Scripts NPM

- `start:dev` - Développement avec watch
- `start:prod` - Démarrage production
- `build` - Compilation TypeScript

Cette architecture modulaire et bien structurée permet une maintenance facile et une évolution progressive de l'API ProcheZMoi.

