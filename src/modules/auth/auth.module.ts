import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
// import { MongooseModule } from '@nestjs/mongoose';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { JwtStrategy } from './strategies/jwt.strategy';
import { UsersModule } from '../users/users.module';
import { UserRepository } from '../users/repository/user.repository';
import { ResetPasswordRepository } from './repository/reset-password.repository';
import config from '../../../convict-config';

@Module({
  imports: [
    UsersModule,
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.register({
      secret: config.get('jwt.secret'),
      signOptions: { expiresIn: config.get('jwt.expiration') },
    }),
  ],
  providers: [AuthService, JwtStrategy, UserRepository, ResetPasswordRepository],
  controllers: [AuthController],
  exports: [AuthService],
})
export class AuthModule { }
