"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const authorizations_controller_1 = require("./authorizations.controller");
const authorizations_service_1 = require("./authorizations.service");
describe('AuthorizationsController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [authorizations_controller_1.AuthorizationsController],
            providers: [authorizations_service_1.AuthorizationsService],
        }).compile();
        controller = module.get(authorizations_controller_1.AuthorizationsController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=authorizations.controller.spec.js.map