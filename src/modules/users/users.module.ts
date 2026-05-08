import { Module } from '@nestjs/common';
import { Permission } from '../../infrastructures/security';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';
import { UserRepository } from './repository/user.repository';
import { UserExistsRule } from './validations';
import { FirebaseCloud } from '../../infrastructures/image';
import { ProfileService } from '../authorizations/profile/profile.service';
import { AuthorizationsModule } from '../authorizations/authorizations.module';

@Module({
  imports: [
    AuthorizationsModule,
  ],
  controllers: [UsersController],
  providers: [
    UsersService,
    UserRepository,
    Permission,
    UserExistsRule,
    FirebaseCloud,
    ProfileService,
  ],
  exports: [UsersService, UserRepository, UserExistsRule],
})
export class UsersModule { }
