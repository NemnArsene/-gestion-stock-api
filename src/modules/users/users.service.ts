import { ForbiddenException, HttpStatus, Injectable, NotFoundException } from '@nestjs/common';
import { UserRepository } from './repository/user.repository';
import { BaseUser, User, UserCategory } from './entities/user.entity';
import { CreateUserDto } from './dto';
import { QueryFilter } from '../../common/interfaces/query-filter.interface';
import * as bcrypt from 'bcrypt';
import { setResponse, t } from 'src/common/helpers/helpers';
import { FirebaseCloud } from 'src/infrastructures/image/firebase';
import { BaseService, UserRole, BaseRepository } from '@gestion-stock/common';
import { ProfileService } from '../authorizations';

@Injectable()
export class UsersService extends BaseService {
  constructor(
    private readonly userRepository: UserRepository,
    private firebaseCloud: FirebaseCloud,
    private profileService: ProfileService,
  ) {
    super(userRepository as any);
  }

  async createUser(user: CreateUserDto | BaseUser) {
    await this.verifyIfUserExist({
      filter: { $or: [{ email: user?.email }, { phone: user?.phone }], enabled: true }
    });
    user.password = await bcrypt.hash(user.password, 10);
    user.roles = this.setRole(user as User);
    user.authorizations ??= await this.getProfileAuthorizations(user.category);

    this.setUserSpecifications(user);
    if (user?.profilePicture && user.profilePicture.startsWith('data:image/')) {
      user.profilePicture = await this.firebaseCloud.getImageUrl(user?.profilePicture, user?.email as string);
    }

    const response = await this.create(user);

    this.logger.log(`User created successfully with id: ${response.data}`);

    // if (user.category === UserCategory.EmployeeEntity) {
    //   this.queueClient.emit(
    //     'employee_created',
    //     new EmployeeCreatedEvent(
    //       user.email,
    //       `${user?.firstName} ${user?.lastName}`,
    //     ),
    //   );
    // } else {
    //   this.queueClient.emit(
    //     'account_created',
    //     new AccountCreatedEvent(user),
    //   );
    // }

    // 📲 Envoi de SMS après la création de compte
    // if (user.tel) {
    //   this.queueClient.emit('sms_received', {
    //     receiver: user.tel,
    //     message: `Bonjour ${user.firstName},\nVotre compte a été créé avec succès. Bienvenue sur Edifice Telecom ! 🎉\nInstaller via ce lien: ${config.get('appUrl.mobile')}\nMerci de nous faire confiance.`
    //   });
    // }

    return setResponse(HttpStatus.CREATED, t('USER_CREATED') as string, response?.data);
  }

  private async verifyIfUserExist(query: QueryFilter) {
    const existVerify = await this.userRepository.findOne({ filter: query });
    if (existVerify) throw new ForbiddenException(`Ce compte existe déjà`);
  }

  private setRole(user: User) {
    if (user.category === UserCategory.ADMIN) {
      return [UserRole.ADMIN];
    }

    if (user.category === UserCategory.MANAGER) {
      return [UserRole.MANAGER];
    }

    if (user.category === UserCategory.CLIENT_COMPANY || user.category === UserCategory.CLIENT_PARTICULAR) {
      return [UserRole.CLIENT];
    }

    // Par défaut, technicien
    return [UserRole.TECHNICIAN];
  }

  private async getProfileAuthorizations(category: number) {
    const profile = await this.profileService.findOne({
      filter: { label: UserCategory[category].toLowerCase() },
    });

    if (!profile)
      throw new NotFoundException(t('error.NO_CATEGORY_AUTHORIZATION'));

    return (profile as any).authorizations || [];
  }

  private setUserSpecifications(user: any) {
    if (user.role === 'TECHNICIAN') {
      this.technicianEntitySpecifications(user);
    }
  }

  technicianEntitySpecifications(user: any) {
    user.isActive = false;
    user.enabled = true;
    
    // Configuration du profil technicien par défaut
    user.technicianProfile = {
      status: 100, // PENDING
      categories: user.technicianProfile?.categories || [],
      experience: user.technicianProfile?.experience || 0,
      rating: 0,
      totalJobs: 0,
      documents: user.technicianProfile?.documents || [],
      availability: false,
    };

    // Assignation des autorisations selon la catégorie (pas le rôle)
    if (user.category === UserCategory.ADMIN) {
      user.authorizations = [
        'user.create', 'user.update', 'user.view', 'user.delete',
        'order.create', 'order.update', 'order.view', 'order.assign',
        'payment.create', 'payment.update', 'payment.view', 'payment.process',
        'schedule.create', 'schedule.update', 'schedule.view', 'schedule.assign'
      ];
    } else if (user.category === UserCategory.MANAGER) {
      user.authorizations = [
        'user.create', 'user.update', 'user.view',
        'order.create', 'order.update', 'order.view', 'order.assign',
        'payment.create', 'payment.update', 'payment.view',
        'schedule.create', 'schedule.update', 'schedule.view', 'schedule.assign'
      ];
    } else if (user.category === UserCategory.CLIENT_COMPANY || user.category === UserCategory.CLIENT_PARTICULAR) {
      user.authorizations = [
        'order.create', 'order.view', 'order.cancel',
        'payment.create', 'payment.view',
        'schedule.create', 'schedule.view', 'schedule.cancel'
      ];
    } else { // TECHNICIAN par défaut
      user.authorizations = [
        'order.view', 'order.update', 'order.complete',
        'schedule.view', 'schedule.update', 'schedule.confirm', 'schedule.complete'
      ];
    }
  }

  async update(filter: QueryFilter, data: any): Promise<any> {
    const existingUser = await this.userRepository.findOne({ filter });
    if (!existingUser) {
      throw new NotFoundException(t('error.NOT_FOUND'));
    }

    // Si la catégorie a changé et que les rôles/autorisations ne sont pas fournis, on les recalcule
    if (data.category && data.category !== existingUser.category) {
      if (!data.roles) {
        data.roles = this.setRole({ category: data.category } as User);
      }
      if (!data.authorizations) {
        data.authorizations = await this.getProfileAuthorizations(data.category);
      }
    }

    // Hachage du mot de passe s'il est fourni
    if (data.password) {
      data.password = await bcrypt.hash(data.password, 10);
    }

    return super.update(filter, data);
  }

  async getFilterElementsByKeys(query: QueryFilter, keyForFilters: string[]) {
    const data = {};
    for (const idKey of keyForFilters) {
      const result = await this.userRepository.baseAggregation({ filter: query }, idKey);
      data[`data${idKey}`] = result ?? [];
    }

    return data;
  }
}
