import { Injectable } from '@nestjs/common';
import { collectDefaultMetrics, Counter, Gauge, Histogram, Registry } from 'prom-client';

@Injectable()
export class MetricsService {
  private readonly registry = new Registry();
  readonly httpRequestsTotal: Counter<string>;
  readonly httpRequestDuration: Histogram<string>;
  readonly activeUsers: Gauge<string>;

  constructor() {
    this.registry.setDefaultLabels({ application: 'monitoring-api' });
    collectDefaultMetrics({ register: this.registry, prefix: 'nodejs_' });

    this.httpRequestsTotal = new Counter({
      name: 'http_requests_total',
      help: 'Nombre total de requêtes HTTP traitées.',
      labelNames: ['method', 'route', 'status'],
      registers: [this.registry],
    });

    this.httpRequestDuration = new Histogram({
      name: 'http_request_duration_seconds',
      help: 'Durée de traitement HTTP en secondes.',
      labelNames: ['method', 'route'],
      buckets: [0.1, 0.3, 0.5, 1, 2, 5],
      registers: [this.registry],
    });

    this.activeUsers = new Gauge({
      name: 'active_users',
      help: 'Nombre d’utilisateurs actifs simulé pour le TP.',
      registers: [this.registry],
    });
    this.activeUsers.set(0);
  }

  recordRequest(method: string, route: string, status: string) {
    this.httpRequestsTotal.inc({ method, route, status });
  }

  startTimer(method: string, route: string) {
    return this.httpRequestDuration.startTimer({ method, route });
  }

  setActiveUsers(count: number) {
    this.activeUsers.set(count);
  }

  getMetrics() {
    return this.registry.metrics();
  }

  getContentType() {
    return this.registry.contentType;
  }
}
