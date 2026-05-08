"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stopLoader = void 0;
exports.dropCollection = dropCollection;
exports.verifyIfCollectionExist = verifyIfCollectionExist;
exports.table = table;
exports.setLoader = setLoader;
const database_mongodb_1 = require("../../src/database/database-mongodb");
const ora_1 = __importDefault(require("ora"));
const console_1 = require("console");
const stream_1 = require("stream");
const database = database_mongodb_1.MongoDatabase.getInstance();
let loader;
async function dropCollection(collectionName) {
    if ((await verifyIfCollectionExist(collectionName)) == 1) {
        setLoader(`Suppression de la collection ${collectionName}`);
        const result = await (await database.getDatabase()).dropCollection(collectionName);
        (0, exports.stopLoader)(result);
    }
}
async function verifyIfCollectionExist(collectionName) {
    const collection = (await database.getDatabase()).listCollections({ name: collectionName }, { nameOnly: true }).toArray();
    return (await collection).length;
}
function table(input) {
    const ts = new stream_1.Transform({ transform(chunk, enc, cb) { cb(null, chunk); } });
    const logger = new console_1.Console({ stdout: ts });
    logger.table(input);
    const table = (ts.read() || '').toString();
    let result = '';
    for (const row of table.split(/[\r\n]+/)) {
        let r = row.replace(/[^┬]*┬/, '┌');
        r = r.replace(/^├─*┼/, '├');
        r = r.replace(/│[^│]*/, '');
        r = r.replace(/^└─*┴/, '└');
        r = r.replace(/'/g, ' ');
        result += `${r}\n`;
    }
    console.log(result);
}
function setLoader(text) {
    loader = (0, ora_1.default)(text).start();
}
const stopLoader = (result) => {
    if (typeof result == 'boolean' && result === true)
        loader?.succeed();
    if (typeof result != 'boolean' && 'insertedCount' in result && result.insertedCount > 0)
        loader?.succeed();
};
exports.stopLoader = stopLoader;
//# sourceMappingURL=common.js.map