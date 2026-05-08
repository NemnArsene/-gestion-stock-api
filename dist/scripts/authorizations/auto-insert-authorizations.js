"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.autoInsertAuthorizations = autoInsertAuthorizations;
const database_1 = require("../../src/database");
const fetch_authorizations_1 = require("./fetch-authorizations");
const common_1 = require("../common");
const database = database_1.MongoDatabase.getInstance();
const collectionName = 'authorizations';
async function autoInsertAuthorizations() {
    try {
        const appAuthorizations = await (0, fetch_authorizations_1.fetchAuthorizations)();
        await (0, common_1.dropCollection)(collectionName);
        (0, common_1.setLoader)('Insertion automatique des autorisations...\n');
        const insertedAuthorizations = await (await database.getDatabase())
            .collection(collectionName)
            .insertMany(appAuthorizations);
        (0, common_1.stopLoader)(insertedAuthorizations);
        console.log('✅ Autorisations insérées avec succès.');
    }
    catch (error) {
        console.error('❌ Erreur lors de l\'insertion des autorisations:', error);
    }
}
if (require.main === module) {
    autoInsertAuthorizations().then(() => process.exit(0));
}
//# sourceMappingURL=auto-insert-authorizations.js.map