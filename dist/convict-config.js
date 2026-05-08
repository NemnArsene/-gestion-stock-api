"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const convict_1 = __importDefault(require("convict"));
const config = (0, convict_1.default)({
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
    host: {
        doc: 'Host du serveur',
        format: String,
        default: 'localhost',
        env: 'HOST'
    },
    redis: {
        host: {
            doc: 'Host de Redis',
            format: String,
            default: 'localhost',
            env: 'REDIS_HOST'
        },
        port: {
            doc: 'Port de Redis',
            format: 'port',
            default: 6379,
            env: 'REDIS_PORT'
        }
    },
    db: {
        host: {
            doc: 'Host de la base de données MongoDB',
            format: String,
            default: '127.0.0.1:27017',
            env: 'MONGODB_HOST'
        },
        name: {
            doc: 'Nom de la base de données',
            format: String,
            default: 'gestion-stock',
            env: 'MONGODB_NAME'
        },
        auth: {
            user: {
                doc: 'Utilisateur MongoDB',
                format: String,
                default: '',
                env: 'MONGODB_USER'
            },
            password: {
                doc: 'Mot de passe MongoDB',
                format: String,
                default: '',
                env: 'MONGODB_PASSWORD'
            }
        }
    },
    jwt: {
        secret: {
            doc: 'Clé secrète JWT',
            format: String,
            default: 'gestion-stock-secret-key',
            env: 'JWT_SECRET'
        },
        expiration: {
            doc: 'Durée de validité du token JWT',
            format: String,
            default: '24h',
            env: 'JWT_EXPIRATION'
        }
    },
    baseUrl: {
        doc: 'URL de base de l\'API',
        format: String,
        default: 'http://localhost:5000/',
        env: 'BASE_URL'
    },
    basePath: {
        doc: 'Chemin de base de l\'API',
        format: String,
        default: 'api/v1',
        env: 'BASE_PATH'
    },
    microservices: {
        queue: {
            port: {
                doc: 'Port du service queue',
                format: 'port',
                default: 5001,
                env: 'QUEUE_PORT'
            },
            host: {
                doc: 'Host du service queue',
                format: String,
                default: 'localhost',
                env: 'QUEUE_HOST'
            }
        },
        payment: {
            port: {
                doc: 'Port du service payment',
                format: 'port',
                default: 5002,
                env: 'PAYMENT_PORT'
            },
            host: {
                doc: 'Host du service payment',
                format: String,
                default: 'localhost',
                env: 'PAYMENT_HOST'
            }
        },
        notification: {
            port: {
                doc: 'Port du service notification',
                format: 'port',
                default: 5003,
                env: 'NOTIFICATION_PORT'
            },
            host: {
                doc: 'Host du service notification',
                format: String,
                default: 'localhost',
                env: 'NOTIFICATION_HOST'
            }
        }
    },
    features: {
        activeSwitch: {
            doc: 'Activer le système de switch',
            format: Boolean,
            default: true,
            env: 'ACTIVE_SWITCH'
        },
        isMockOtp: {
            doc: 'Utiliser des OTP mockés',
            format: Boolean,
            default: true,
            env: 'IS_MOCK_OTP'
        },
        isDisableOrderProcess: {
            doc: 'Désactiver le processus de commande',
            format: Boolean,
            default: false,
            env: 'IS_DISABLE_ORDER_PROCESS'
        },
        isSendingDataViaEndpoint: {
            doc: 'Envoyer les données via endpoint',
            format: Boolean,
            default: false,
            env: 'IS_SENDING_DATA_VIA_ENDPOINT'
        },
        appDisabled: {
            doc: "Désactiver complètement l'application (mode maintenance ou paiement)",
            format: Boolean,
            default: false,
            env: 'APP_DISABLED'
        },
        maintenanceType: {
            doc: "Type de page affichée quand l'app est désactivée : 'maintenance' ou 'payment'",
            format: ['maintenance', 'payment'],
            default: 'maintenance',
            env: 'MAINTENANCE_TYPE'
        },
        maintenanceMessage: {
            doc: 'Message personnalisé affiché sur la page de maintenance',
            format: String,
            default: "L'application est temporairement en maintenance. Nous revenons très bientôt.",
            env: 'MAINTENANCE_MESSAGE'
        },
        activeCump: {
            doc: 'Activer le calcul automatique du CUMP (Coût Moyen Pondéré)',
            format: Boolean,
            default: true,
            env: 'ACTIVE_CUMP'
        }
    },
    cors: {
        origin: {
            doc: 'Origines autorisées pour CORS',
            format: String,
            default: '*',
            env: 'CORS_ORIGIN'
        },
        credentials: {
            doc: 'Autoriser les credentials CORS',
            format: Boolean,
            default: true,
            env: 'CORS_CREDENTIALS'
        }
    },
    swagger: {
        title: {
            doc: 'Titre de la documentation Swagger',
            format: String,
            default: 'Gestion de stock API',
            env: 'SWAGGER_TITLE'
        },
        description: {
            doc: 'Description de la documentation Swagger',
            format: String,
            default: 'API pour la plateforme de services Gestion de stock',
            env: 'SWAGGER_DESCRIPTION'
        },
        version: {
            doc: 'Version de l\'API',
            format: String,
            default: '1.0',
            env: 'SWAGGER_VERSION'
        },
        path: {
            doc: 'Chemin d\'accès à Swagger',
            format: String,
            default: '/api',
            env: 'SWAGGER_PATH'
        }
    },
    fluentdHost: {
        doc: 'Host Fluentd pour les logs',
        format: String,
        default: '',
        env: 'FLUENTD_HOST'
    },
    telStore: {
        doc: 'Numéro de téléphone du magasin',
        format: String,
        default: '620000000',
        env: 'TEL_STORE'
    },
    telIndirectClient: {
        doc: 'Numéro de téléphone du client indirect',
        format: String,
        default: '610000000',
        env: 'TEL_INDIRECT_CLIENT'
    },
    time_otp_expire: {
        value: {
            doc: 'Durée d\'expiration de l\'OTP en minutes',
            format: Number,
            default: 5,
            env: 'TIME_OTP_EXPIRE'
        }
    },
    activeForEnv: {
        doc: 'Environnements actifs',
        format: Array,
        default: ['development', 'staging'],
        env: 'ACTIVE_FOR_ENV'
    },
    exportSalt: {
        doc: 'Salt pour l\'export des données',
        format: String,
        default: 'cHJvY2hlem1vaS1leHBvcnQtc2FsdC0yMDI0LXBhc3N3b3JkLWdlbmVyYXRvci1iYXNlNjQ=',
        env: 'EXPORT_SALT'
    },
    activeSnitch: {
        doc: 'Activer le système de snitch',
        format: Boolean,
        default: true,
        env: 'ACTIVE_SNITCH'
    }
});
const env = config.get('env');
config.loadFile('./src/env/' + env + '.json');
config.validate({ allowed: 'strict' });
exports.default = config;
//# sourceMappingURL=convict-config.js.map