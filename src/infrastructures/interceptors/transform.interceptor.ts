import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

/**
 * Interface de réponse API normalisée — §5.1 de l'audit.
 * Partageable avec le frontend via OpenAPI.
 */
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  timestamp: string;
  meta?: {
    total?: number;
    cursor?: string;
  };
}

/**
 * Intercepteur global qui encapsule toutes les réponses dans un format uniforme :
 * { success: true, data: T, timestamp: string }
 */
@Injectable()
export class TransformInterceptor<T>
  implements NestInterceptor<T, ApiResponse<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponse<T>> {
    return next.handle().pipe(
      map((data) => ({
        success: true,
        data,
        timestamp: new Date().toISOString(),
      })),
    );
  }
}
