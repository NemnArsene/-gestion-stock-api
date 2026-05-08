import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import config from '../../convict-config';

@Module({
  imports: [
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async () => {
        const connectionUrl = config.get('db.auth.user') && config.get('db.auth.password')
          ? `mongodb://${config.get('db.auth.user')}:${config.get('db.auth.password')}@${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`
          : `mongodb://${config.get('db.host')}/${config.get('db.name')}?retryWrites=true&w=majority`;

        return {
          uri: connectionUrl,
          maxPoolSize: 10,
          serverSelectionTimeoutMS: 5000,
          socketTimeoutMS: 45000,
        };
      },
    }),
  ],
})
export class DatabaseModule {}

