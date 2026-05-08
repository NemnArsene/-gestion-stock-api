"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResetPasswordRepository = void 0;
const common_1 = require("../../../common");
class ResetPasswordRepository extends common_1.BaseRepository {
    async delete(filter) {
        return (await this.getCollection()).deleteOne(filter);
    }
}
exports.ResetPasswordRepository = ResetPasswordRepository;
//# sourceMappingURL=reset-password.repository.js.map