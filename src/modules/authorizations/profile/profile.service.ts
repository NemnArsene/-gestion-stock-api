import { Injectable } from "@nestjs/common";
import { ProfileRepository } from "./profile.repository";
import { BaseService } from "@gestion-stock/common";

@Injectable()
export class ProfileService extends BaseService {
  constructor(private readonly profileRepository: ProfileRepository) {
    super(profileRepository as any);
  }

  async findProfiles(query: QueryOptions) {
    return (await this.findAll(query)).data;
  }
}