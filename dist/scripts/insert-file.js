"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const readline_1 = __importDefault(require("readline"));
const user_file_script_1 = require("./users/user-file.script");
(async () => {
    const prompt = readline_1.default.createInterface({
        input: process.stdin,
        output: process.stdout
    });
    console.log('* Vous êtes sur le point d\'insérer les données d\'exemple de ProcheZMoi, ce processus effacera les collections existantes.');
    prompt.question('* Voulez-vous continuer? (y/n): ', async (answer) => {
        if (answer === 'y') {
            await (0, user_file_script_1.insertUsers)();
            console.log('Données des utilisateurs insérées avec succès.');
        }
        prompt.close();
    });
    prompt.on('close', () => {
        process.exit();
    });
})();
//# sourceMappingURL=insert-file.js.map