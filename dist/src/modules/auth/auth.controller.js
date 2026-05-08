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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const common_1 = require("@nestjs/common");
const throttler_1 = require("@nestjs/throttler");
const users_1 = require("../users");
const auth_service_1 = require("./auth.service");
const swagger_1 = require("@nestjs/swagger");
const dtos_1 = require("./dtos");
let AuthController = class AuthController {
    constructor(authService, userService) {
        this.authService = authService;
        this.userService = userService;
    }
    login(credential) {
        return this.authService.login(credential);
    }
    loginOtp(credential) {
        return this.authService.loginOtp(credential);
    }
    verifyOtp(body) {
        return this.authService.verifyOtp(body);
    }
    register(createUser) {
        return this.userService.createUser(createUser);
    }
    resetPassword(resetPasswordDto) {
        return this.authService.sendResetPasswordMail(resetPasswordDto);
    }
    async changePassword(resetToken, response) {
        await this.authService.getResetPasswordView(resetToken.token);
        return response.render('reset-password');
    }
    async setNewPassword(newPasswordDto, resetToken, response) {
        const data = await this.authService.setNewPassword(newPasswordDto, resetToken.token);
        return response.render('reset-password', { data });
    }
    async refreshToken(token) {
        return await this.authService.refeshToken(token);
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, swagger_1.ApiOkResponse)({
        description: 'The user has successfully been authenticated',
        type: users_1.AuthUser,
    }),
    (0, swagger_1.ApiUnauthorizedResponse)({
        description: 'Incorrect credentials send to the server',
    }),
    (0, swagger_1.ApiBody)({ type: dtos_1.CredentialOtpDto }),
    (0, throttler_1.Throttle)({ short: { ttl: 60000, limit: 5 } }),
    (0, common_1.Post)('login'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.CredentialDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, swagger_1.ApiBody)({ type: dtos_1.CredentialDto }),
    (0, common_1.Post)('loginOtp'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.CredentialOtpDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "loginOtp", null);
__decorate([
    (0, swagger_1.ApiBody)({ type: dtos_1.CredentialDto }),
    (0, common_1.Post)('verify-otp'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "verifyOtp", null);
__decorate([
    (0, swagger_1.ApiCreatedResponse)({ description: 'The user has successfully been created' }),
    (0, swagger_1.ApiBody)({ type: users_1.CreateUserDto }),
    (0, common_1.Post)('register'),
    (0, common_1.HttpCode)(201),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.RegisterUserDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "register", null);
__decorate([
    (0, common_1.Post)('reset-password'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.ResetPasswordDto]),
    __metadata("design:returntype", void 0)
], AuthController.prototype, "resetPassword", null);
__decorate([
    (0, common_1.Get)('change-password/:token'),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.ResetToken, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
__decorate([
    (0, common_1.Post)('change-password/:token'),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Param)()),
    __param(2, (0, common_1.Res)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.NewPasswordDto,
        dtos_1.ResetToken, Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "setNewPassword", null);
__decorate([
    (0, swagger_1.ApiOkResponse)({ description: 'New access token generated', type: dtos_1.NewToken }),
    (0, swagger_1.ApiBody)({ type: dtos_1.RefreshTokenDto }),
    (0, common_1.Post)('refresh-token'),
    (0, common_1.HttpCode)(200),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [dtos_1.RefreshTokenDto]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "refreshToken", null);
exports.AuthController = AuthController = __decorate([
    (0, swagger_1.ApiTags)('Authentication'),
    (0, common_1.Controller)('auth'),
    __param(1, (0, common_1.Inject)((0, common_1.forwardRef)(() => users_1.UsersService))),
    __metadata("design:paramtypes", [auth_service_1.AuthService,
        users_1.UsersService])
], AuthController);
//# sourceMappingURL=auth.controller.js.map