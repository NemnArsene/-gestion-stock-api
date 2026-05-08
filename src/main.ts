import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { WinstonModule } from 'nest-winston';
import { AppModule } from './app.module';
import config from '../convict-config';
import { winstonLoggerConfig } from './infrastructures';
import { AllExceptionsFilter } from './infrastructures/filters/all-exceptions.filter';
import { TransformInterceptor } from './infrastructures/interceptors/transform.interceptor';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: WinstonModule.createLogger({
      instance: winstonLoggerConfig,
    }),
  });

  // Configuration CORS
  app.enableCors({
    origin: config.get('cors.origin'),
    credentials: config.get('cors.credentials'),
  });

  // Configuration du préfixe global
  app.setGlobalPrefix(config.get('basePath'));

  // Configuration des pipes de validation
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  // Filtre d'exception global — normalise toutes les erreurs
  app.useGlobalFilters(new AllExceptionsFilter());

  // Intercepteur global — normalise toutes les réponses
  app.useGlobalInterceptors(new TransformInterceptor());

  // Configuration Swagger
  const swaggerConfig = new DocumentBuilder()
    .setTitle(config.get('swagger.title'))
    .setDescription(config.get('swagger.description'))
    .setVersion(config.get('swagger.version'))
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup(config.get('swagger.path'), app, document);

  const port = config.get('port');
  const host = config.get('host');

  await app.listen(port, host);

  winstonLoggerConfig.info(`Application Gestion de Stock démarrée sur http://${host}:${port}`, { context: 'Bootstrap' });

  console.log(`🚀 Application Gestion de Stock démarrée sur http://${host}:${port}`);
  console.log(`📚 Documentation Swagger disponible sur http://${host}:${port}${config.get('swagger.path')}`);
}

bootstrap().catch((error) => {
  winstonLoggerConfig.error(`Erreur lors du démarrage de l'application: ${error.message}`, {
    stack: error.stack,
    context: 'Bootstrap'
  });
  process.exit(1);
});
