"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const nest_winston_1 = require("nest-winston");
const app_module_1 = require("./app.module");
const convict_config_1 = __importDefault(require("../convict-config"));
const infrastructures_1 = require("./infrastructures");
const all_exceptions_filter_1 = require("./infrastructures/filters/all-exceptions.filter");
const transform_interceptor_1 = require("./infrastructures/interceptors/transform.interceptor");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, {
        logger: nest_winston_1.WinstonModule.createLogger({
            instance: infrastructures_1.winstonLoggerConfig,
        }),
    });
    app.enableCors({
        origin: convict_config_1.default.get('cors.origin'),
        credentials: convict_config_1.default.get('cors.credentials'),
    });
    app.setGlobalPrefix(convict_config_1.default.get('basePath'));
    app.useGlobalPipes(new common_1.ValidationPipe({
        transform: true,
        whitelist: true,
        forbidNonWhitelisted: true,
    }));
    app.useGlobalFilters(new all_exceptions_filter_1.AllExceptionsFilter());
    app.useGlobalInterceptors(new transform_interceptor_1.TransformInterceptor());
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle(convict_config_1.default.get('swagger.title'))
        .setDescription(convict_config_1.default.get('swagger.description'))
        .setVersion(convict_config_1.default.get('swagger.version'))
        .addBearerAuth()
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup(convict_config_1.default.get('swagger.path'), app, document);
    const port = convict_config_1.default.get('port');
    const host = convict_config_1.default.get('host');
    await app.listen(port, host);
    infrastructures_1.winstonLoggerConfig.info(`Application Gestion de Stock démarrée sur http://${host}:${port}`, { context: 'Bootstrap' });
    console.log(`🚀 Application Gestion de Stock démarrée sur http://${host}:${port}`);
    console.log(`📚 Documentation Swagger disponible sur http://${host}:${port}${convict_config_1.default.get('swagger.path')}`);
}
bootstrap().catch((error) => {
    infrastructures_1.winstonLoggerConfig.error(`Erreur lors du démarrage de l'application: ${error.message}`, {
        stack: error.stack,
        context: 'Bootstrap'
    });
    process.exit(1);
});
//# sourceMappingURL=main.js.map