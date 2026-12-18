import { Controller, Get, Param, ParseIntPipe, Post, BadRequestException } from '@nestjs/common';
import { MetricsService } from './metrics/metrics.service';

@Controller('demo')
export class AppController {
  constructor(private readonly metrics: MetricsService) {}

  @Get('hello')
  hello() {
    return { message: 'Bonjour ! Cette route génère des métriques Prometheus.' };
  }

  @Get('products')
  products() {
    return [
      { id: 1, name: 'Clavier' },
      { id: 2, name: 'Souris' },
      { id: 3, name: 'Écran' },
    ];
  }

  // Exemple Gauge : POST /api/demo/active-users/12
  @Post('active-users/:count')
  setActiveUsers(@Param('count', ParseIntPipe) count: number) {
    if (count < 0) throw new BadRequestException('Le nombre doit être positif ou nul.');
    this.metrics.setActiveUsers(count);
    return { message: 'Gauge mise à jour.', activeUsers: count };
  }
}
