"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertUsers = insertUsers;
const database_1 = require("../../src/database");
const users_1 = require("../../src/modules/users");
const enums_1 = require("../../src/common/enums");
const bcrypt = __importStar(require("bcrypt"));
const moment_1 = __importDefault(require("moment"));
const common_1 = require("../common");
const profiles_1 = require("../profiles");
const database = database_1.MongoDatabase.getInstance();
const collectionName = 'users';
const createSampleUsers = async () => {
    const adminPassword = await bcrypt.hash("Admin123!", 10);
    const commonPassword = await bcrypt.hash("123456", 10);
    return [
        {
            category: users_1.UserCategory.ADMIN,
            firstName: "Admin",
            lastName: "Edifice",
            email: "admin@edifice.com",
            phone: 620000000,
            password: adminPassword,
            role: enums_1.UserRole.ADMIN,
            enabled: true,
            authorizations: await (0, profiles_1.getProfileAuthorization)(users_1.UserCategory.ADMIN) || [],
            created_at: (0, moment_1.default)().valueOf(),
            updated_at: (0, moment_1.default)().valueOf()
        },
        {
            category: users_1.UserCategory.MANAGER,
            firstName: "Gerant",
            lastName: "Tradex",
            email: "tradex@edifice.com",
            shop: "TRADEX",
            phone: 610000001,
            password: commonPassword,
            role: enums_1.UserRole.MANAGER,
            enabled: true,
            authorizations: await (0, profiles_1.getProfileAuthorization)(users_1.UserCategory.MANAGER) || [],
            created_at: (0, moment_1.default)().valueOf(),
            updated_at: (0, moment_1.default)().valueOf()
        },
        {
            category: users_1.UserCategory.MANAGER,
            firstName: "Gerant",
            lastName: "Shell",
            email: "shell@edifice.com",
            shop: "SHELL",
            phone: 610000002,
            password: commonPassword,
            role: enums_1.UserRole.MANAGER,
            enabled: true,
            authorizations: await (0, profiles_1.getProfileAuthorization)(users_1.UserCategory.MANAGER) || [],
            created_at: (0, moment_1.default)().valueOf(),
            updated_at: (0, moment_1.default)().valueOf()
        }
    ];
};
async function insertUsers() {
    try {
        console.log('--- Démarrage de l\'insertion des utilisateurs ---');
        await (0, profiles_1.insertProfiles)();
        (0, common_1.setLoader)('Nettoyage et insertion des utilisateurs\n');
        const db = await database.getDatabase();
        const usersCollection = db.collection(collectionName);
        await usersCollection.deleteMany({});
        const sampleUsers = await createSampleUsers();
        const result = await usersCollection.insertMany(sampleUsers);
        (0, common_1.stopLoader)(result);
        console.log(`✅ ${result.insertedCount} utilisateurs insérés avec succès.`);
    }
    catch (error) {
        console.error('❌ Erreur lors de l\'insertion des utilisateurs :', error);
    }
}
insertUsers().then(() => process.exit(0));
//# sourceMappingURL=user-file.script.js.map