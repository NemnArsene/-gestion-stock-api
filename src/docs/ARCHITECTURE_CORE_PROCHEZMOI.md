# Architecture ProcheZMoi API - Mise à jour Core Dossiers

## Vue d'ensemble

Cette documentation présente l'architecture mise à jour de l'API ProcheZMoi, inspirée de l'architecture La Pasta Core avec les trois dossiers critiques :

1. **`src/env/`** - Configuration par environnement avec Convict
2. **`src/database/`** - Gestion des connexions MongoDB avec pattern Singleton
3. **`src/infrastructures/`** - Services d'infrastructure (logging, sécurité, images)

---

## 1. Dossier `src/env/` - Configuration par Environnement

### Architecture

```
src/env/
├── development.json    # Configuration développement
├── staging.json        # Configuration staging
├── production.json     # Configuration production
└── convict-config.ts   # Configuration Convict centralisée
```

### Configuration Convict

Le système utilise **Convict** pour une gestion centralisée et validée de la configuration :

```typescript
// src/env/convict-config.ts
import convict from 'convict';

const config = convict({
  env: {
    doc: 'Environnement d\'exécution',
    format: ['development', 'staging', 'production'],
    default: 'development',
    env: 'NODE_ENV'
  },
  port: {
    doc: 'Port d\'écoute du serveur',
    format: 'port',
    default: 5000,
    env: 'PORT'
  },
  // ... autres configurations
});
```

### Configurations par Environnement

#### **Development.json**
```json
{
  "env": "development",
  "port": 5000,
  "host": "localhost",
  "db": {
    "host": "127.0.0.1:27017",
    "name": "prochezmoi"
  },
  "jwt": {
    "secret": "prochezmoi-dev-secret-key",
    "expiration": "24h"
  },
  "features": {
    "activeSwitch": true,
    "isMockOtp": true
  }
}
```

#### **Staging.json**
```json
{
  "env": "staging",
  "port": 3001,
  "host": "api",
  "db": {
    "host": "mongodb",
    "name": "prochezmoi",
    "auth": { "user": "", "password": "" }
  },
  "rabbitmq": {
    "hostname": "staging-rabbitmq.prochezmoi.com",
    "port": 5672
  }
}
```

#### **Production.json**
```json
{
  "env": "production",
  "port": 3001,
  "host": "api",
  "db": {
    "host": "mongodb",
    "name": "prochezmoi",
    "auth": { "user": "", "password": "" }
  },
  "rabbitmq": {
    "hostname": "rabbitmq.prochezmoi.com",
    "port": 5672,
    "protocol": "amqps"
  }
}
```

---

## 2. Dossier `src/database/` - Gestion Base de Données

### Architecture

```
src/database/
├── database-mongodb.ts    # Singleton MongoDB principal
├── database.module.ts     # Module NestJS
└── index.ts              # Exports
```

### Pattern Singleton MongoDB

```typescript
// src/database/database-mongodb.ts
export class MongoDatabase {
  private static instance: MongoDatabase;
  private options!: MongoClientOptions;
  private db!: Db;

  // Singleton Pattern
  public static getInstance = (): MongoDatabase => 
    MongoDatabase.instance ??= new MongoDatabase();

  // Connexion lazy loading
  public getDatabase = async (): Promise<Db> => 
    this.db ??= await this.setDatabase();

  private async setDatabase(): Promise<Db> {
    // Configuration d'authentification si nécessaire
    if (config.get('db.auth.user') && config.get('db.auth.password')) {
      this.options.auth = {
        username: config.get('db.auth.user'),
        password: config.get('db.auth.password')
      };
    }

    // Connexion MongoDB
    const connection = await MongoClient.connect(this.connectionUrl, this.options);
    return connection.db(config.get('db.name'));
  }
}
```

### Module Database NestJS

```typescript
// src/database/database.module.ts
@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async () => {
        const connectionUrl = config.get('db.auth.user') && config.get('db.auth.password')
          ? `mongodb://${config.get('db.auth.user')}:${config.get('db.auth.password')}@${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`
          : `mongodb://${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`;

        return {
          uri: connectionUrl,
          useNewUrlParser: true,
          useUnifiedTopology: true,
          maxPoolSize: 10,
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
        };
      },
    }),
  ],
})
export class DatabaseModule {}
```

---

## 3. Dossier `src/infrastructures/` - Services d'Infrastructure

### Architecture

```
src/infrastructures/
├── image/
│   ├── firebase.ts          # Service Firebase Storage
│   └── index.ts
├── logger/
│   ├── winston-logger.config.ts  # Configuration Winston
│   └── index.ts
└── security/
    ├── authorizations/      # Autorisations par module
    │   ├── user-authorization.ts
    │   ├── order-authorization.ts
    │   ├── payment-authorization.ts
    │   ├── schedule-authorization.ts
    │   └── switch-authorization.ts
    ├── permission.ts       # Système de permissions centralisé
    ├── authorization.interface.ts
    └── index.ts
```

### 3.1 Service d'Images (`src/infrastructures/image/`)

#### **FirebaseCloud** (`firebase.ts`)

```typescript
export class FirebaseCloud {
  constructor() {
    const firebaseConfig = {
      apiKey: process.env.FIREBASE_API_KEY,
      authDomain: process.env.FIREBASE_AUTH_DOMAIN,
      projectId: process.env.FIREBASE_PROJECT_ID,
      storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
      // ...
    };

    this.app = initializeApp(firebaseConfig);
    this.storage = getStorage(this.app);
  }

  async uploadImage(image: string, nameRef: string): Promise<any> {
    const storeRef = ref(this.storage, `prochezmoi/${nameRef}`);
    await uploadString(storeRef, image, 'data_url');
    return storeRef;
  }

  async getImageUrl(image: string, name: string): Promise<string> {
    const uploadedRef = await this.uploadImage(image, name);
    return await getDownloadURL(uploadedRef);
  }
}
```

### 3.2 Service de Logging (`src/infrastructures/logger/`)

#### **Winston Logger** (`winston-logger.config.ts`)

```typescript
const loggerObj: winston.Logger = winston.createLogger({
  level: config.get('env') === 'development' ? 'debug' : 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({ stack: true }),
    winston.format.json()
  ),
  transports: [
    // Fichier erreurs
    new winston.transports.File({
      level: 'error',
      filename: `${process.cwd()}/logs/error.log`,
      maxsize: 5242880, // 5MB
      maxFiles: 5
    }),
    // Fichier combiné
    new winston.transports.File({
      filename: `${process.cwd()}/logs/combined.log`,
      maxsize: 5242880,
      maxFiles: 5
    }),
    // Console
    new winston.transports.Console({
      level: config.get('env') === 'development' ? 'silly' : 'info',
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.timestamp(),
        winston.format.printf(({ timestamp, level, message, context, ...meta }) => {
          return `${timestamp} [${context || 'Application'}] ${level}: ${message} ${
            Object.keys(meta).length ? JSON.stringify(meta) : ''
          }`;
        })
      )
    })
  ]
});
```


### 3.3 Service de Sécurité (`src/infrastructures/security/`)

#### **Système de Permissions Centralisé**

```typescript
// src/infrastructures/security/permission.ts
@Injectable()
export class Permission {
  static moduleAuthorization(
    user: JwtPayload,
    action: ModuleAction,
    resourceId?: string
  ): void {
    if (!user) {
      throw new ForbiddenException('Utilisateur non authentifié');
    }

    const hasPermission = this.checkPermission(user.role, action);
    
    if (!hasPermission) {
      throw new ForbiddenException(
        `Permission insuffisante pour effectuer l'action ${action}`
      );
    }

    if (resourceId && !this.canAccessResource(user, resourceId)) {
      throw new ForbiddenException(
        'Accès non autorisé à cette ressource'
      );
    }
  }

  private static checkPermission(role: string, action: ModuleAction): boolean {
    const permissions = {
      [UserRole.ADMIN]: [
        ModuleAction.CREATE,
        ModuleAction.VIEW,
        ModuleAction.UPDATE,
        ModuleAction.DELETE,
        ModuleAction.VALIDATE,
        ModuleAction.REJECT,
        ModuleAction.APPROVE,
        ModuleAction.ASSIGN,
        ModuleAction.COMPLETE,
      ],
      [UserRole.MANAGER]: [
        ModuleAction.CREATE,
        ModuleAction.VIEW,
        ModuleAction.UPDATE,
        ModuleAction.VALIDATE,
        ModuleAction.REJECT,
        ModuleAction.APPROVE,
        ModuleAction.ASSIGN,
        ModuleAction.COMPLETE,
      ],
      [UserRole.TECHNICIAN]: [
        ModuleAction.VIEW,
        ModuleAction.UPDATE,
        ModuleAction.COMPLETE,
      ],
      [UserRole.CLIENT]: [
        ModuleAction.CREATE,
        ModuleAction.VIEW,
        ModuleAction.UPDATE,
        ModuleAction.CANCEL,
      ],
    };

    return permissions[role]?.includes(action) || false;
  }
}
```

#### **Autorisations par Module**

Chaque module a ses propres autorisations :

- **UserAuthorization** : Gestion des utilisateurs
- **OrderAuthorization** : Gestion des commandes
- **PaymentAuthorization** : Gestion des paiements
- **ScheduleAuthorization** : Gestion des plannings
- **SwitchAuthorization** : Gestion du système de switch

---

## Enchaînements et Flux de Données

### 1. Flux de Démarrage de l'Application

```mermaid
graph TD
    A[main.ts] --> B[Chargement config convict-config]
    B --> C[Sélection environnement NODE_ENV]
    C --> D[Chargement fichier env/*.json]
    D --> E[Initialisation Winston Logger]
    E --> F[Connexion MongoDB via DatabaseModule]
    F --> G[Configuration microservices]
    G --> H[Démarrage serveur NestJS]
```

### 2. Flux de Connexion Base de Données

```mermaid
graph TD
    A[Service demande DB] --> B[DatabaseModule.forRootAsync]
    B --> C[Configuration Convict]
    C --> D[Construction URI MongoDB]
    D --> E[Connexion Mongoose]
    E --> F[Pool de connexions]
    F --> G[Retour DB connectée]
```

### 3. Flux de Logging

```mermaid
graph TD
    A[Événement application] --> B[Winston Logger]
    B --> C[Console Transport]
    B --> D[File Transport - error.log]
    B --> E[File Transport - combined.log]
    B --> F{Environnement != development?}
    F -->|Oui| G[Fluentd Transport]
    F -->|Non| H[Logging local uniquement]
    G --> I[Envoi vers Fluentd Server]
    I --> J[Monitoring externe]
```

### 4. Flux de Sécurité

```mermaid
graph TD
    A[Requête HTTP] --> B[JwtGuard]
    B --> C{Token valide?}
    C -->|Non| D[401 Unauthorized]
    C -->|Oui| E[getUser from token]
    E --> F[Permission.moduleAuthorization]
    F --> G{User autorisé?}
    G -->|Non| H[403 Forbidden]
    G -->|Oui| I[Exécution contrôleur]
    I --> J[Service métier]
```

---

## Points d'Intégration Critiques

### 1. Configuration Convict
- **Fichier**: `src/env/convict-config.ts`
- **Rôle**: Chargement automatique de la configuration selon `NODE_ENV`
- **Impact**: Tous les services dépendent de cette configuration
- **Avantage**: Validation automatique et gestion des types

### 2. Singleton MongoDB
- **Avantage**: Une seule connexion par instance d'application
- **Risque**: Point de défaillance unique
- **Mitigation**: Gestion d'erreurs et reconnexion automatique
- **Pool**: Configuration du pool de connexions pour la scalabilité

### 3. Logging Distribué
- **Développement**: Logs locaux uniquement
- **Staging/Production**: Logs + Fluentd pour monitoring
- **Avantage**: Centralisation des logs pour debugging
- **Format**: JSON structuré pour l'analyse

### 4. Sécurité Granulaire
- **Modules d'autorisation** spécifiques par entité métier
- **Pattern**: Chaque action métier a sa propre vérification
- **Avantage**: Sécurité fine et auditable
- **Centralisation**: Système de permissions unifié

---

## Utilisation dans l'Application

### Configuration dans main.ts

```typescript
import config from './env/convict-config';
import { winstonLogger } from './infrastructures';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: winstonLogger,
  });

  // Configuration CORS
  app.enableCors({
    origin: config.get('cors.origin'),
    credentials: config.get('cors.credentials'),
  });

  // Configuration Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle(config.get('swagger.title'))
    .setDescription(config.get('swagger.description'))
    .setVersion(config.get('swagger.version'))
    .addBearerAuth()
    .build();
  
  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(config.get('swagger.path'), app, document);

  const port = config.get('port');
  const host = config.get('host');
  
  await app.listen(port, host);
  
  winstonLogger.info(`Application démarrée sur http://${host}:${port}`, {
    context: 'Bootstrap',
    environment: config.get('env'),
    port,
    host,
    swaggerPath: config.get('swagger.path')
  });
}
```

### Configuration dans app.module.ts

```typescript
import config from './env/convict-config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [() => config],
    }),
    DatabaseModule,
    // ... autres modules
  ],
})
export class AppModule {}
```

---

## Avantages de cette Architecture

### 1. **Configuration Centralisée**
- Gestion unifiée de la configuration
- Validation automatique des paramètres
- Support multi-environnement

### 2. **Performance Optimisée**
- Pattern Singleton pour MongoDB
- Pool de connexions configuré
- Logging asynchrone

### 3. **Sécurité Renforcée**
- Autorisations granulaires par module
- Validation des permissions centralisée
- Audit trail complet

### 4. **Maintenabilité**
- Séparation claire des responsabilités
- Services d'infrastructure réutilisables
- Configuration par environnement

### 5. **Monitoring et Debugging**
- Logs structurés et centralisés
- Intégration Fluentd pour le monitoring
- Health checks pour la base de données

Cette architecture modulaire et bien structurée permet une maintenance facile et une évolution progressive de l'API ProcheZMoi, en s'inspirant des meilleures pratiques de La Pasta Core.
