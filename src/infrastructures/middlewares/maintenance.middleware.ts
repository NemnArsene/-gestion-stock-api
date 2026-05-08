import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import config from '../../../convict-config';

/**
 * Middleware de désactivation de l'application.
 * Contrôlé par la variable d'environnement APP_DISABLED.
 *
 * - APP_DISABLED=true  → Renvoie HTTP 503 avec le type et le message de maintenance
 * - MAINTENANCE_TYPE   → "maintenance" | "payment"
 * - MAINTENANCE_MESSAGE → Message personnalisé affiché côté frontend
 */
@Injectable()
export class MaintenanceMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction): void {
    const appDisabled = config.get('features.appDisabled');

    if (!appDisabled) {
      return next();
    }

    const maintenanceType = config.get('features.maintenanceType');
    const maintenanceMessage = config.get('features.maintenanceMessage');

    res.status(503).json({
      statusCode: 503,
      error: 'Service Unavailable',
      maintenanceType,
      message: maintenanceMessage,
    });
  }
}
