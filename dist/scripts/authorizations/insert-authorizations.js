"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const database_1 = require("../../src/database");
const fetch_authorizations_1 = require("./fetch-authorizations");
const readline_1 = __importDefault(require("readline"));
const common_1 = require("../common");
const database = database_1.MongoDatabase.getInstance();
const collectionName = 'authorizations';
(async () => {
    const appAuthorizations = await (0, fetch_authorizations_1.fetchAuthorizations)();
    console.log('* Les autorisations suivantes seront insérer dans la collection authorizations:');
    (0, common_1.table)(appAuthorizations.map((authorization) => {
        return {
            module: authorization.label,
            actions: authorization.actions.join(', '),
        };
    }));
    const prompt = readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    prompt.question("Voulez-vous procéder à l'insertion des autorisations (y/n) ? : ", async (answer) => {
        if (answer == 'y') {
            try {
                await (0, common_1.dropCollection)(collectionName);
                (0, common_1.setLoader)('Insertion des autorisations\n');
                const insertedAuthorizations = await (await database.getDatabase())
                    .collection(collectionName)
                    .insertMany(appAuthorizations);
                (0, common_1.stopLoader)(insertedAuthorizations);
            }
            catch (error) {
                console.error(error);
            }
        }
        prompt.close();
    });
    prompt.on('close', () => {
        process.exit();
    });
})();
//# sourceMappingURL=insert-authorizations.js.map