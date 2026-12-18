import { Counter, Gauge, Histogram } from 'prom-client';
export declare class MetricsService {
    private readonly registry;
    readonly httpRequestsTotal: Counter<string>;
    readonly httpRequestDuration: Histogram<string>;
    readonly activeUsers: Gauge<string>;
    constructor();
    recordRequest(method: string, route: string, status: string): void;
    startTimer(method: string, route: string): (labels?: Partial<Record<string, string | number>> | undefined) => number;
    setActiveUsers(count: number): void;
    getMetrics(): Promise<string>;
    getContentType(): "text/plain; version=0.0.4; charset=utf-8";
}
