import { MetricsService } from './metrics/metrics.service';
export declare class AppController {
    private readonly metrics;
    constructor(metrics: MetricsService);
    hello(): {
        message: string;
    };
    products(): {
        id: number;
        name: string;
    }[];
    setActiveUsers(count: number): {
        message: string;
        activeUsers: number;
    };
}
