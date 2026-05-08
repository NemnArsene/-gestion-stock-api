"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const snitchs_service_1 = require("./snitchs.service");
describe('SnitchsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [snitchs_service_1.SnitchsService],
        }).compile();
        service = module.get(snitchs_service_1.SnitchsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=snitchs.service.spec.js.map