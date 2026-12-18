import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from '@nestjs/common';
import { Request, Response } from 'express';
import { Observable, finalize } from 'rxjs';
import { MetricsService } from './metrics.service';

@Injectable()
export class HttpMetricsInterceptor implements NestInterceptor {
  constructor(private readonly metrics: MetricsService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();

    // Ne pas compter le scrape Prometheus comme une requête métier.
    if (req.path === '/metrics') return next.handle();

    const method = req.method;
    // Le modèle de route évite une série différente pour chaque ID d'URL.
    const route = req.route?.path ? `${req.baseUrl}${req.route.path}` : 'unmatched';
    const endTimer = this.metrics.startTimer(method, route);

    return next.handle().pipe(finalize(() => {
      this.metrics.recordRequest(method, route, String(res.statusCode));
      endTimer();
    }));
  }
}
