import { Response } from 'express';
import { AuthUser, UsersService } from '@gestion-stock-module/users';
import { AuthService } from './auth.service';
import { CredentialDto, CredentialOtpDto, NewPasswordDto, NewToken, RefreshTokenDto, RegisterUserDto, ResetPasswordDto, ResetToken } from './dtos';
export declare class AuthController {
    private readonly authService;
    private readonly userService;
    constructor(authService: AuthService, userService: UsersService);
    login(credential: CredentialDto): Promise<AuthUser>;
    loginOtp(credential: CredentialOtpDto): Promise<QueryResult>;
    verifyOtp(body: any): Promise<AuthUser>;
    register(createUser: RegisterUserDto): Promise<QueryResult>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<QueryResult>;
    changePassword(resetToken: ResetToken, response: Response): Promise<void>;
    setNewPassword(newPasswordDto: NewPasswordDto, resetToken: ResetToken, response: Response): Promise<void>;
    refreshToken(token: RefreshTokenDto): Promise<NewToken>;
}
