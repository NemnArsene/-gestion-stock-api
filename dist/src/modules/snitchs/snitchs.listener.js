"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
var SnitchsListener_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SnitchsListener = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const snitchs_repository_1 = require("./repository/snitchs.repository");
const moment_1 = __importDefault(require("moment"));
let SnitchsListener = SnitchsListener_1 = class SnitchsListener {
    constructor(snitchRepository) {
        this.snitchRepository = snitchRepository;
        this.logger = new common_1.Logger(SnitchsListener_1.name);
    }
    async handleSnitchLogEvent(payload) {
        try {
            const { action, user, shop, newData, oldData, collectionName, description } = payload;
            const snitchObject = {
                action,
                user: {
                    _id: user?._id?.toString() || 'SYSTEME',
                    category: user?.category || 300,
                    firstName: user?.firstName || 'SYSTEME',
                    lastName: user?.lastName || 'SUDO',
                    phone: user?.phone,
                },
                shop: shop || 'GLOBAL',
                newData,
                oldData,
                collectionName,
                description,
                created_at: (0, moment_1.default)().valueOf(),
            };
            await this.snitchRepository.create(snitchObject);
        }
        catch (error) {
            this.logger.error('Failed to process snitch event', error);
        }
    }
};
exports.SnitchsListener = SnitchsListener;
__decorate([
    (0, event_emitter_1.OnEvent)('snitch.log'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SnitchsListener.prototype, "handleSnitchLogEvent", null);
exports.SnitchsListener = SnitchsListener = SnitchsListener_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [snitchs_repository_1.SnitchRepository])
], SnitchsListener);
//# sourceMappingURL=snitchs.listener.js.map