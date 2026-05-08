import { BaseService } from '@gestion-stock/common';
import { JwtService } from '@nestjs/jwt';
import { AuthUser } from '@gestion-stock-module/users';
import { UsersService } from '@gestion-stock-module/users';
import { UserRepository } from '@gestion-stock-module/users';
import { CredentialDto, CredentialOtpDto, NewPasswordDto, NewToken, RefreshTokenDto, ResetPasswordDto } from './dtos';
import { ResetPasswordRepository } from './repository';
export declare class AuthService extends BaseService {
    private readonly userService;
    private readonly userRepository;
    private jwtService;
    private resetPasswordRepository;
    constructor(userService: UsersService, userRepository: UserRepository, jwtService: JwtService, resetPasswordRepository: ResetPasswordRepository);
    mockOtp: {
        "300": number;
        "250": number;
        "1": number;
        "0": number;
    };
    login(credential: CredentialDto): Promise<AuthUser>;
    loginOtp(credential: CredentialOtpDto): Promise<QueryResult>;
    verifyOtp(body: any): Promise<AuthUser>;
    sendResetPasswordMail(resetPasswordDto: ResetPasswordDto): Promise<QueryResult>;
    getResetPasswordView(token: string): Promise<string>;
    setNewPassword(newPasswordDto: NewPasswordDto, token: string): Promise<{
        error: string;
        success?: undefined;
    } | {
        success: string;
        error?: undefined;
    }>;
    refeshToken({ token }: RefreshTokenDto): Promise<NewToken>;
    private getUser;
    getUserByOtpCode(value: number): Promise<AuthUser>;
    getRandomString(size: number, numberOnly: NumberConstructor): string;
    private verifyPassword;
    private generateToken;
}
