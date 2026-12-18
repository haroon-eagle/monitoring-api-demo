"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MetricsService = void 0;
const common_1 = require("@nestjs/common");
const prom_client_1 = require("prom-client");
let MetricsService = class MetricsService {
    constructor() {
        this.registry = new prom_client_1.Registry();
        this.registry.setDefaultLabels({ application: 'monitoring-api' });
        (0, prom_client_1.collectDefaultMetrics)({ register: this.registry, prefix: 'nodejs_' });
        this.httpRequestsTotal = new prom_client_1.Counter({
            name: 'http_requests_total',
            help: 'Nombre total de requêtes HTTP traitées.',
            labelNames: ['method', 'route', 'status'],
            registers: [this.registry],
        });
        this.httpRequestDuration = new prom_client_1.Histogram({
            name: 'http_request_duration_seconds',
            help: 'Durée de traitement HTTP en secondes.',
            labelNames: ['method', 'route'],
            buckets: [0.1, 0.3, 0.5, 1, 2, 5],
            registers: [this.registry],
        });
        this.activeUsers = new prom_client_1.Gauge({
            name: 'active_users',
            help: 'Nombre d’utilisateurs actifs simulé pour le TP.',
            registers: [this.registry],
        });
        this.activeUsers.set(0);
    }
    recordRequest(method, route, status) {
        this.httpRequestsTotal.inc({ method, route, status });
    }
    startTimer(method, route) {
        return this.httpRequestDuration.startTimer({ method, route });
    }
    setActiveUsers(count) {
        this.activeUsers.set(count);
    }
    getMetrics() {
        return this.registry.metrics();
    }
    getContentType() {
        return this.registry.contentType;
    }
};
exports.MetricsService = MetricsService;
exports.MetricsService = MetricsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], MetricsService);
//# sourceMappingURL=metrics.service.js.map