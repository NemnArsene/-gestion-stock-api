"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const user_repository_1 = require("./repository/user.repository");
const user_entity_1 = require("./entities/user.entity");
const bcrypt = __importStar(require("bcrypt"));
const helpers_1 = require("../../common/helpers/helpers");
const firebase_1 = require("../../infrastructures/image/firebase");
const common_2 = require("../../common");
const authorizations_1 = require("../authorizations");
let UsersService = class UsersService extends common_2.BaseService {
    constructor(userRepository, firebaseCloud, profileService) {
        super(userRepository);
        this.userRepository = userRepository;
        this.firebaseCloud = firebaseCloud;
        this.profileService = profileService;
    }
    async createUser(user) {
        await this.verifyIfUserExist({
            filter: { $or: [{ email: user?.email }, { phone: user?.phone }], enabled: true }
        });
        user.password = await bcrypt.hash(user.password, 10);
        user.roles = this.setRole(user);
        user.authorizations ??= await this.getProfileAuthorizations(user.category);
        this.setUserSpecifications(user);
        if (user?.profilePicture && user.profilePicture.startsWith('data:image/')) {
            user.profilePicture = await this.firebaseCloud.getImageUrl(user?.profilePicture, user?.email);
        }
        const response = await this.create(user);
        this.logger.log(`User created successfully with id: ${response.data}`);
        return (0, helpers_1.setResponse)(common_1.HttpStatus.CREATED, (0, helpers_1.t)('USER_CREATED'), response?.data);
    }
    async verifyIfUserExist(query) {
        const existVerify = await this.userRepository.findOne({ filter: query });
        if (existVerify)
            throw new common_1.ForbiddenException(`Ce compte existe déjà`);
    }
    setRole(user) {
        if (user.category === user_entity_1.UserCategory.ADMIN) {
            return [common_2.UserRole.ADMIN];
        }
        if (user.category === user_entity_1.UserCategory.MANAGER) {
            return [common_2.UserRole.MANAGER];
        }
        if (user.category === user_entity_1.UserCategory.CLIENT_COMPANY || user.category === user_entity_1.UserCategory.CLIENT_PARTICULAR) {
            return [common_2.UserRole.CLIENT];
        }
        return [common_2.UserRole.TECHNICIAN];
    }
    async getProfileAuthorizations(category) {
        const profile = await this.profileService.findOne({
            filter: { label: user_entity_1.UserCategory[category].toLowerCase() },
        });
        if (!profile)
            throw new common_1.NotFoundException((0, helpers_1.t)('error.NO_CATEGORY_AUTHORIZATION'));
        return profile.authorizations || [];
    }
    setUserSpecifications(user) {
        if (user.role === 'TECHNICIAN') {
            this.technicianEntitySpecifications(user);
        }
    }
    technicianEntitySpecifications(user) {
        user.isActive = false;
        user.enabled = true;
        user.technicianProfile = {
            status: 100,
            categories: user.technicianProfile?.categories || [],
            experience: user.technicianProfile?.experience || 0,
            rating: 0,
            totalJobs: 0,
            documents: user.technicianProfile?.documents || [],
            availability: false,
        };
        if (user.category === user_entity_1.UserCategory.ADMIN) {
            user.authorizations = [
                'user.create', 'user.update', 'user.view', 'user.delete',
                'order.create', 'order.update', 'order.view', 'order.assign',
                'payment.create', 'payment.update', 'payment.view', 'payment.process',
                'schedule.create', 'schedule.update', 'schedule.view', 'schedule.assign'
            ];
        }
        else if (user.category === user_entity_1.UserCategory.MANAGER) {
            user.authorizations = [
                'user.create', 'user.update', 'user.view',
                'order.create', 'order.update', 'order.view', 'order.assign',
                'payment.create', 'payment.update', 'payment.view',
                'schedule.create', 'schedule.update', 'schedule.view', 'schedule.assign'
            ];
        }
        else if (user.category === user_entity_1.UserCategory.CLIENT_COMPANY || user.category === user_entity_1.UserCategory.CLIENT_PARTICULAR) {
            user.authorizations = [
                'order.create', 'order.view', 'order.cancel',
                'payment.create', 'payment.view',
                'schedule.create', 'schedule.view', 'schedule.cancel'
            ];
        }
        else {
            user.authorizations = [
                'order.view', 'order.update', 'order.complete',
                'schedule.view', 'schedule.update', 'schedule.confirm', 'schedule.complete'
            ];
        }
    }
    async update(filter, data) {
        const existingUser = await this.userRepository.findOne({ filter });
        if (!existingUser) {
            throw new common_1.NotFoundException((0, helpers_1.t)('error.NOT_FOUND'));
        }
        if (data.category && data.category !== existingUser.category) {
            if (!data.roles) {
                data.roles = this.setRole({ category: data.category });
            }
            if (!data.authorizations) {
                data.authorizations = await this.getProfileAuthorizations(data.category);
            }
        }
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        return super.update(filter, data);
    }
    async getFilterElementsByKeys(query, keyForFilters) {
        const data = {};
        for (const idKey of keyForFilters) {
            const result = await this.userRepository.baseAggregation({ filter: query }, idKey);
            data[`data${idKey}`] = result ?? [];
        }
        return data;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [user_repository_1.UserRepository,
        firebase_1.FirebaseCloud,
        authorizations_1.ProfileService])
], UsersService);
//# sourceMappingURL=users.service.js.map