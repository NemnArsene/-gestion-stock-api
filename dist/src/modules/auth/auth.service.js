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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("../../common");
const common_2 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const convict_config_1 = __importDefault(require("../../../convict-config"));
const users_1 = require("../users");
const users_2 = require("../users");
const users_3 = require("../users");
const repository_1 = require("./repository");
const bcrypt = __importStar(require("bcrypt"));
const moment_1 = __importDefault(require("moment"));
const helpers_1 = require("../../common/helpers");
let AuthService = class AuthService extends common_1.BaseService {
    constructor(userService, userRepository, jwtService, resetPasswordRepository) {
        super(userRepository);
        this.userService = userService;
        this.userRepository = userRepository;
        this.jwtService = jwtService;
        this.resetPasswordRepository = resetPasswordRepository;
        this.mockOtp = {
            [`${users_1.UserCategory.ADMIN}`]: 123456,
            [`${users_1.UserCategory.MANAGER}`]: 12345,
            [`${users_1.UserCategory.CLIENT_COMPANY}`]: 1234,
            [`${users_1.UserCategory.CLIENT_PARTICULAR}`]: 123,
        };
    }
    async login(credential) {
        this.logger.log(`Tentative de connexion pour l'email: [${credential.email}]`);
        const user = await this.getUser(credential.email);
        this.logger.log(`Utilisateur trouvé: ${user.firstName} ${user.lastName}`);
        await this.verifyPassword(credential.password, user.password);
        delete user.password;
        return {
            ...user,
            accessToken: `${await this.generateToken({
                sub: user._id,
                email: user.email,
                category: user.category,
                shop: user.shop,
                enabled: user.enabled,
                authorizations: user.authorizations,
            })}`,
        };
    }
    async loginOtp(credential) {
        const { emailOrTel } = credential;
        const obj = new RegExp(/^6[0-9]{8}$/).test(emailOrTel)
            ? { tel: emailOrTel }
            : { email: emailOrTel };
        const users = (await this.userService.findAll({ filter: { ...obj, enabled: true } }))?.data;
        if (users instanceof Error || users?.length <= 0)
            throw new common_2.HttpException((0, helpers_1.t)('error.BAD_CREDENTIAL'), 400);
        if (users.length > 1)
            throw new common_2.HttpException((0, helpers_1.t)('error.NOT_ACCEPTABLE'), common_2.HttpStatus.NOT_ACCEPTABLE);
        const category = users[0]?.category;
        const userOtp = {
            value: ((convict_config_1.default.get('isMockOtp')) || [`${convict_config_1.default.get('telStore')}`, `${convict_config_1.default.get('telIndirectClient')}`].includes(`${emailOrTel}`))
                ? this.mockOtp[`${category}`] : Number(this.getRandomString(4, Number)),
            expiredAt: (0, moment_1.default)().add(convict_config_1.default.get('time_otp_expire.value'), 'minutes').valueOf()
        };
        await this.userRepository.update({ _id: users[0]?._id }, { userOtp: userOtp });
        const envs = convict_config_1.default.get('activeForEnv');
        if (['development'].includes(convict_config_1.default.get('env')) || emailOrTel !== convict_config_1.default.get('telStore')) {
            this.logger.log(`emailOrt tel is ${emailOrTel} and telStore is : ${convict_config_1.default.get('telStore')}`);
        }
        return users[0];
    }
    async verifyOtp(body) {
        const user = await this.getUserByOtpCode(body.value);
        delete user.password;
        return {
            ...user,
            accessToken: `${await this.generateToken({
                sub: user._id,
                email: user.email,
                phone: user.phone,
                category: user.category,
                shop: user.shop,
                enabled: user.enabled,
                authorizations: user.authorizations,
            })}`,
        };
    }
    async sendResetPasswordMail(resetPasswordDto) {
        const user = (await this.userService.findOne({
            filter: { email: resetPasswordDto.email },
        }));
        if (user instanceof Error)
            throw new common_2.NotFoundException((0, helpers_1.t)('error.NO_ACCOUNT'));
        const token = await this.generateToken({ sub: user._id, email: user.email, phone: user?.phone }, '15m');
        const resetData = await this.resetPasswordRepository.create({
            userId: user._id.toString(),
            email: user.email,
            token,
        });
        if (resetData.insertedId) {
            return (0, helpers_1.setResponse)(common_2.HttpStatus.OK, (0, helpers_1.t)('mail.RESET_MAIL_SENT'));
        }
    }
    async getResetPasswordView(token) {
        const payload = this.jwtService.decode(token, {
            complete: false,
        });
        if (!payload || Date.now() >= payload.exp * 1000)
            throw new common_2.ForbiddenException((0, helpers_1.t)('error.INVALID_TOKEN'));
        const resetProcess = await this.resetPasswordRepository.findOne({
            filter: { _id: payload.sub, email: payload.email },
        });
        if (!resetProcess)
            throw new common_2.NotFoundException((0, helpers_1.t)('error.NO_RESET_REQUEST'));
        return 'reset-password';
    }
    async setNewPassword(newPasswordDto, token) {
        if (newPasswordDto.newPassword == '' ||
            newPasswordDto.newPasswordConfirm == '') {
            return { error: 'Veuillez remplir tous les champs' };
        }
        if (newPasswordDto.newPassword !== newPasswordDto.newPasswordConfirm) {
            return { error: 'Les deux mots de passe sont differents' };
        }
        const payload = this.jwtService.decode(token);
        if (!payload)
            throw new common_2.ForbiddenException((0, helpers_1.t)('error.INVALID_TOKEN'));
        const user = (await this.userService.findOne({
            filter: { _id: payload.sub, email: payload.email },
        }));
        if (user instanceof Error)
            throw new common_2.NotFoundException((0, helpers_1.t)('error.NO_ACCOUNT'));
        user.password = await bcrypt.hash(newPasswordDto.newPassword, 10);
        const updatedPassword = await this.userService.update({ _id: user._id }, { password: user.password });
        if (updatedPassword.status == 200) {
            await this.resetPasswordRepository.delete({
                _id: payload.sub, email: payload.email
            });
            return { success: 'Mot de passe réinitialisé avec succès' };
        }
    }
    async refeshToken({ token }) {
        const payload = this.jwtService.decode(token);
        return {
            newToken: `${await this.generateToken({
                sub: payload.sub,
                email: payload.email,
                phone: payload.phone,
                category: payload.category,
                shop: payload.shop,
                enabled: payload.enabled,
                authorizations: payload.authorizations,
            })}`,
        };
    }
    async getUser(email) {
        this.logger.log(`Recherche utilisateur avec filtre: { email: "${email}", enabled: true }`);
        let user = (await this.userService.findOne({
            filter: { email, enabled: true },
        }));
        if (user instanceof Error) {
            this.logger.error(`Erreur lors de la recherche de l'utilisateur ${email}`);
            throw new common_2.UnauthorizedException((0, helpers_1.t)('error.BAD_CREDENTIAL'));
        }
        return user;
    }
    async getUserByOtpCode(value) {
        const curenTime = (0, moment_1.default)().valueOf();
        let user = (await this.userService.findOne({
            filter: { 'userOtp.value': value, enabled: true },
        }));
        if (user instanceof Error)
            throw new common_2.UnauthorizedException((0, helpers_1.t)('error.BAD_CREDENTIAL'));
        if (curenTime >= user?.userOtp?.expiredAt) {
            throw new common_2.UnauthorizedException((0, helpers_1.t)('error.EXPIRE_TIME'));
        }
        await this.userRepository.updateDeleteFeild({ _id: user?._id }, { userOtp: "" });
        return {
            ...user,
            accessToken: `${await this.generateToken({
                sub: user._id,
                email: user.email,
                phone: user?.phone,
            })}`,
        };
    }
    getRandomString(size, numberOnly) {
        size = size || 10;
        const chars = numberOnly
            ? '0123456789'
            : '0123456789ABCDEFGHIJKLMNOPQRSTUVWXTZ';
        let randomstring = '';
        for (let i = 0; i < size; i++) {
            const rnum = Math.floor(Math.random() * chars.length);
            randomstring += chars.substring(rnum, rnum + 1);
        }
        return randomstring;
    }
    async verifyPassword(password, hashPassword) {
        if (!(await bcrypt.compare(password, hashPassword)))
            throw new common_2.UnauthorizedException((0, helpers_1.t)('error.BAD_CREDENTIAL'));
    }
    async generateToken(payload, expirationTime = convict_config_1.default.get('jwt.expiration')) {
        return await this.jwtService.signAsync({
            sub: payload.sub,
            email: payload.email,
            phone: payload.phone,
            category: payload.category,
            shop: payload.shop,
            enabled: payload.enabled,
            authorizations: payload.authorizations
        }, {
            expiresIn: expirationTime,
            secret: convict_config_1.default.get('jwt.secret'),
        });
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_2.Injectable)(),
    __param(0, (0, common_2.Inject)((0, common_2.forwardRef)(() => users_2.UsersService))),
    __metadata("design:paramtypes", [users_2.UsersService,
        users_3.UserRepository,
        jwt_1.JwtService,
        repository_1.ResetPasswordRepository])
], AuthService);
//# sourceMappingURL=auth.service.js.map