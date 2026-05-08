"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateSnitchDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const create_snitch_dto_1 = require("./create-snitch.dto");
class UpdateSnitchDto extends (0, swagger_1.PartialType)(create_snitch_dto_1.CreateSnitchDto) {
}
exports.UpdateSnitchDto = UpdateSnitchDto;
//# sourceMappingURL=update-snitch.dto.js.map