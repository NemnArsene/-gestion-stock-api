import { Injectable, Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { SnitchRepository } from './repository/snitchs.repository';
import { Snitch } from './entities/snitch.entity';
import moment from 'moment';

@Injectable()
export class SnitchsListener {
  private readonly logger = new Logger(SnitchsListener.name);

  constructor(private readonly snitchRepository: SnitchRepository) {}

  @OnEvent('snitch.log')
  async handleSnitchLogEvent(payload: any) {
    try {
      const { action, user, shop, newData, oldData, collectionName, description } = payload;

      const snitchObject: Snitch = {
        action,
        user: {
          _id: user?._id?.toString() || 'SYSTEME',
          category: user?.category || 300,
          firstName: user?.firstName || 'SYSTEME',
          lastName: user?.lastName || 'SUDO',
          phone: user?.phone,
        },
        shop: shop || 'GLOBAL',
        newData,
        oldData,
        collectionName,
        description,
        created_at: moment().valueOf(),
      };

      await this.snitchRepository.create(snitchObject);
    } catch (error) {
      this.logger.error('Failed to process snitch event', error);
    }
  }
}
