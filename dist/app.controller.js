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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppController = void 0;
const common_1 = require("@nestjs/common");
const metrics_service_1 = require("./metrics/metrics.service");
let AppController = class AppController {
    constructor(metrics) {
        this.metrics = metrics;
    }
    hello() {
        return { message: 'Bonjour ! Cette route génère des métriques Prometheus.' };
    }
    products() {
        return [
            { id: 1, name: 'Clavier' },
            { id: 2, name: 'Souris' },
            { id: 3, name: 'Écran' },
        ];
    }
    setActiveUsers(count) {
        if (count < 0)
            throw new common_1.BadRequestException('Le nombre doit être positif ou nul.');
        this.metrics.setActiveUsers(count);
        return { message: 'Gauge mise à jour.', activeUsers: count };
    }
};
exports.AppController = AppController;
__decorate([
    (0, common_1.Get)('hello'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "hello", null);
__decorate([
    (0, common_1.Get)('products'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], AppController.prototype, "products", null);
__decorate([
    (0, common_1.Post)('active-users/:count'),
    __param(0, (0, common_1.Param)('count', common_1.ParseIntPipe)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], AppController.prototype, "setActiveUsers", null);
exports.AppController = AppController = __decorate([
    (0, common_1.Controller)('demo'),
    __metadata("design:paramtypes", [metrics_service_1.MetricsService])
], AppController);
//# sourceMappingURL=app.controller.js.map