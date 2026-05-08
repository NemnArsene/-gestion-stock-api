import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { BaseRepository } from '../../../common/base/base.repository';

@Injectable()
export class UserRepository extends BaseRepository {
  constructor() {
    super();
  }

}
