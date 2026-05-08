"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.fetchAuthorizations = fetchAuthorizations;
const convict_config_1 = __importDefault(require("../../convict-config"));
const fs_1 = __importDefault(require("fs"));
const glob_1 = require("glob");
const common_1 = require("../common");
const actionNameRegEx = convict_config_1.default.get('env') === 'development'
    ? /(?:[a-zA-Z]+)(?=\.actions\.ts)/gm
    : /(?:[a-zA-Z]+)(?=\.actions\.js)/gm;
const contentRegEx = convict_config_1.default.get('env') === 'development'
    ? /(?<=')[a-zA-Z0-9_]+(?=')/gm
    : /(?<=")[a-zA-Z0-9_]+(?=")/gm;
const actionFilesRegEx = convict_config_1.default.get('env') === 'development'
    ? '**/src/**/*.actions.ts'
    : '**/src/**/*.actions.js';
const appAuthorizations = [];
function fetchActions(file) {
    const fileContent = fs_1.default.readFileSync(file, { encoding: 'utf8', flag: 'r' });
    const matches = fileContent.match(contentRegEx);
    return matches ? matches : [];
}
function setAuthorization(file) {
    const actions = fetchActions(file);
    const fileName = file.split('/').pop();
    const labelMatch = fileName?.match(actionNameRegEx);
    if (labelMatch && actions.length > 0) {
        const label = labelMatch.toString();
        appAuthorizations.push({ label, actions, enable: true });
    }
}
async function fetchAuthorizations() {
    (0, common_1.setLoader)("Récupération des autorisations dans l'application \n");
    const files = await (0, glob_1.glob)(actionFilesRegEx);
    for (const file of files)
        setAuthorization(file);
    (0, common_1.stopLoader)(true);
    return appAuthorizations;
}
//# sourceMappingURL=fetch-authorizations.js.map