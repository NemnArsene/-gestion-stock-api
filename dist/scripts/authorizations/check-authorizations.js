"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const database_mongodb_1 = require("../../src/database/database-mongodb");
const common_1 = require("../common");
const fetch_authorizations_1 = require("./fetch-authorizations");
const database = database_mongodb_1.MongoDatabase.getInstance();
const collectionName = 'authorizations';
async function getAuthorizationsInDB() {
    (0, common_1.setLoader)('Récuperation des autorisations dans la DB\n');
    const dbAuthorizations = await (await database.getDatabase()).collection(collectionName).find().project({ _id: 0 }).toArray();
    (0, common_1.stopLoader)(true);
    return dbAuthorizations;
}
function getIncompatibleAuthorizations(loopedAuthorization, filteredAuthorization) {
    const loopedActions = loopedAuthorization.map(authorization => [...authorization.actions]).flat();
    const filteredActions = filteredAuthorization.map(authorization => [...authorization.actions]).flat();
    return loopedActions.filter(action => !filteredActions.includes(action));
}
function displayResult(resultName, data) {
    if (data.length)
        (0, common_1.table)([{ [resultName]: data.join(', ') }]);
}
(async () => {
    const appAuthorizations = await (0, fetch_authorizations_1.fetchAuthorizations)();
    const dbAuthorizations = await getAuthorizationsInDB();
    if (JSON.stringify(dbAuthorizations) !== JSON.stringify(appAuthorizations)) {
        console.log('\n* Des incohérences dans les autorisations ont été trouvées!');
        console.log('* Ci-dessous la liste des autorisations incohérentes.');
        const authorizationNotInApp = getIncompatibleAuthorizations(dbAuthorizations, appAuthorizations);
        const authorizationNotInDb = getIncompatibleAuthorizations(appAuthorizations, dbAuthorizations);
        displayResult('autorisations non présent dans le code', authorizationNotInApp);
        displayResult('autorisations non présent dans la db', authorizationNotInDb);
        process.exit();
    }
    console.log('\n* Vérification des autorisations terminée');
    process.exit();
})();
//# sourceMappingURL=check-authorizations.js.map