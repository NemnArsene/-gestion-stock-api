"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const snitchs_controller_1 = require("./snitchs.controller");
const snitchs_service_1 = require("./snitchs.service");
describe('SnitchsController', () => {
    let controller;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            controllers: [snitchs_controller_1.SnitchsController],
            providers: [snitchs_service_1.SnitchsService],
        }).compile();
        controller = module.get(snitchs_controller_1.SnitchsController);
    });
    it('should be defined', () => {
        expect(controller).toBeDefined();
    });
});
//# sourceMappingURL=snitchs.controller.spec.js.map