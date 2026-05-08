"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.insertProfiles = insertProfiles;
exports.getProfileAuthorization = getProfileAuthorization;
const database_1 = require("../../src/database");
const users_1 = require("../../src/modules/users");
const actions_1 = require("../../src/modules/authorizations/actions");
const actions_2 = require("../../src/modules/shops/actions");
const snitch_actions_1 = require("../../src/modules/snitchs/actions/snitch.actions");
const common_1 = require("../common");
const database = database_1.MongoDatabase.getInstance();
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
const profiles = [
    {
        label: users_1.UserCategory[users_1.UserCategory.CLIENT_PARTICULAR].toLowerCase(),
        authorizations: [
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
        ]
    },
    {
        label: users_1.UserCategory[users_1.UserCategory.CLIENT_COMPANY].toLowerCase(),
        authorizations: [
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
        ]
    },
    {
        label: users_1.UserCategory[users_1.UserCategory.TECHNICIAN].toLowerCase(),
        authorizations: [
            actions_1.CategoryAction.VIEW,
            actions_1.ProductAction.VIEW,
            actions_1.ProductAction.VIEW_ALERTS,
            actions_1.StockAction.VIEW_LEVELS,
            actions_1.StockAction.CREATE_ENTRY,
            actions_1.MovementAction.VIEW,
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
        ]
    },
    {
        label: users_1.UserCategory[users_1.UserCategory.MANAGER].toLowerCase(),
        authorizations: [
            ...Object.values(actions_1.CategoryAction),
            ...Object.values(actions_1.ProductAction),
            ...Object.values(actions_1.SaleAction),
            ...Object.values(actions_1.StockAction),
            ...Object.values(actions_1.SupplierAction),
            ...Object.values(actions_1.InventoryAction),
            ...Object.values(actions_1.MovementAction),
            actions_1.ReportingAction.VIEW_DASHBOARD,
            actions_1.ReportingAction.VIEW_FORECAST,
            actions_1.UserAction.VIEW,
            actions_1.UserAction.UPDATE,
            actions_1.UserAction.CHANGE_PASSWORD,
            actions_1.UserAction.CREATE,
            actions_2.ShopAction.VIEW,
        ]
    },
    {
        label: users_1.UserCategory[users_1.UserCategory.ADMIN].toLowerCase(),
        authorizations: allActions,
    },
];
async function insertProfiles() {
    try {
        await (0, common_1.dropCollection)(collectionName);
        (0, common_1.setLoader)('Insertion des profils d\'autorisation\n');
        const insertedProfiles = await (await database.getDatabase()).collection(collectionName).insertMany(profiles);
        (0, common_1.stopLoader)(insertedProfiles);
    }
    catch (error) {
        console.error(error);
    }
}
async function getProfileAuthorization(category) {
    try {
        const labelCategory = users_1.UserCategory[category]?.toLowerCase();
        const profile = await (await database.getDatabase()).collection(collectionName).findOne({
            label: labelCategory
        });
        if (profile) {
            return profile.authorizations;
        }
    }
    catch (error) {
        console.error(error);
    }
}
//# sourceMappingURL=profiles.script.js.map