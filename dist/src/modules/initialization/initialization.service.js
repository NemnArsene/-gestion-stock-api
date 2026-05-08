"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var InitializationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.InitializationService = void 0;
const common_1 = require("@nestjs/common");
const auto_insert_authorizations_1 = require("../../../scripts/authorizations/auto-insert-authorizations");
const auto_insert_profiles_1 = require("../../../scripts/authorizations/auto-insert-profiles");
const database_1 = require("../../database");
const mongodb_1 = require("mongodb");
let InitializationService = InitializationService_1 = class InitializationService {
    constructor() {
        this.logger = new common_1.Logger(InitializationService_1.name);
    }
    async onModuleInit() {
        this.logger.log('--- Démarrage de l\'initialisation automatique ---');
        try {
            await (0, auto_insert_authorizations_1.autoInsertAuthorizations)();
            await (0, auto_insert_profiles_1.autoInsertProfiles)();
            await this.initializeShops();
            await this.refreshAdminAuthorizations();
            this.logger.log('✅ Initialisation terminée avec succès.');
        }
        catch (error) {
            this.logger.error('❌ Erreur lors de l\'initialisation :', error.message);
        }
    }
    async initializeShops() {
        const db = await database_1.MongoDatabase.getInstance().getDatabase();
        const shopsCollection = db.collection('shops');
        const count = await shopsCollection.countDocuments();
        if (count === 0) {
            this.logger.log('Insertion des boutiques par défaut...');
            const shops = [
                { _id: new mongodb_1.ObjectId(), id: 'TRADEX', name: 'Tradex PK14', location: 'Douala, PK14', description: 'Station Tradex PK14', active: true, created_at: Date.now() },
                { _id: new mongodb_1.ObjectId(), id: 'SHELL', name: 'Shell Akwa', location: 'Douala, Akwa', description: 'Station Shell Akwa', active: true, created_at: Date.now() },
            ];
            await shopsCollection.insertMany(shops);
        }
        else {
            this.logger.log('Des boutiques existent déjà, saut de l\'étape.');
        }
    }
    async refreshAdminAuthorizations() {
        const db = await database_1.MongoDatabase.getInstance().getDatabase();
        const profilesCollection = db.collection('profiles');
        const usersCollection = db.collection('users');
        const adminProfile = await profilesCollection.findOne({ label: 'admin' });
        if (adminProfile && adminProfile.authorizations) {
            this.logger.log('Mise à jour des autorisations des administrateurs...');
            await usersCollection.updateMany({ category: 300 }, { $set: { authorizations: adminProfile.authorizations } });
        }
    }
};
exports.InitializationService = InitializationService;
exports.InitializationService = InitializationService = InitializationService_1 = __decorate([
    (0, common_1.Injectable)()
], InitializationService);
//# sourceMappingURL=initialization.service.js.map