"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.autoInsertProfiles = autoInsertProfiles;
const user_entity_1 = require("../../src/modules/users/entities/user.entity");
const database_mongodb_1 = require("../../src/database/database-mongodb");
const common_1 = require("../common");
const actions_1 = require("../../src/modules/authorizations/actions");
const actions_2 = require("../../src/modules/shops/actions");
const snitch_actions_1 = require("../../src/modules/snitchs/actions/snitch.actions");
const database = database_mongodb_1.MongoDatabase.getInstance();
const collectionName = 'profiles';
const allActions = [
    ...Object.values(actions_1.CategoryAction),
    ...Object.values(actions_1.ProductAction),
    ...Object.values(actions_1.SaleAction),
    ...Object.values(actions_1.StockAction),
    ...Object.values(actions_1.SupplierAction),
    ...Object.values(actions_1.InventoryAction),
    ...Object.values(actions_1.MovementAction),
    ...Object.values(actions_1.ReportingAction),
    ...Object.values(actions_1.UserAction),
    ...Object.values(actions_2.ShopAction),
    ...Object.values(snitch_actions_1.SnitchAction),
];
const authorizations = [
    {
        label: user_entity_1.UserCategory[user_entity_1.UserCategory.CLIENT_PARTICULAR].toLowerCase(),
        authorizations: [
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
        ],
    },
    {
        label: user_entity_1.UserCategory[user_entity_1.UserCategory.CLIENT_COMPANY].toLowerCase(),
        authorizations: [
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
        ],
    },
    {
        label: user_entity_1.UserCategory[user_entity_1.UserCategory.TECHNICIAN].toLowerCase(),
        authorizations: [
            actions_1.CategoryAction.VIEW,
            actions_1.ProductAction.VIEW,
            actions_1.StockAction.VIEW_LEVELS,
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
        ],
    },
    {
        label: user_entity_1.UserCategory[user_entity_1.UserCategory.MANAGER].toLowerCase(),
        authorizations: [
            ...Object.values(actions_1.CategoryAction),
            ...Object.values(actions_1.ProductAction),
            ...Object.values(actions_1.SaleAction),
            ...Object.values(actions_1.StockAction),
            ...Object.values(actions_1.SupplierAction),
            ...Object.values(actions_1.InventoryAction),
            ...Object.values(actions_1.MovementAction),
            actions_1.ReportingAction.VIEW_DASHBOARD,
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CREATE,
            actions_2.ShopAction.VIEW,
        ],
    },
    {
        label: user_entity_1.UserCategory[user_entity_1.UserCategory.ADMIN].toLowerCase(),
        authorizations: allActions,
    },
];
async function autoInsertProfiles() {
    try {
        await (0, common_1.dropCollection)(collectionName);
        (0, common_1.setLoader)('Insertion automatique des profiles...\n');
        const insertedProfiles = await (await database.getDatabase())
            .collection(collectionName)
            .insertMany(authorizations);
        (0, common_1.stopLoader)(insertedProfiles);
        console.log('✅ Profils insérés avec succès.');
    }
    catch (error) {
        console.error('❌ Erreur lors de l\'insertion des profils:', error);
    }
}
if (require.main === module) {
    autoInsertProfiles().then(() => process.exit(0));
}
//# sourceMappingURL=auto-insert-profiles.js.map