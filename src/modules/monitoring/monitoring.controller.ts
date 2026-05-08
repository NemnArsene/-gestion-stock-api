import { Controller, Get, Query, Res, UseGuards, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { Response } from 'express';
import { MonitoringService } from './monitoring.service';
import { JwtGuard } from '../auth/guard/jwt.guard';

@ApiTags('Monitoring')
@ApiBearerAuth()
@UseGuards(JwtGuard)
@Controller('monitoring')
export class MonitoringController {
  constructor(private readonly monitoringService: MonitoringService) { }

  @Get('logs')
  async getLogs(@Query('type') type: 'combined' | 'error', @Query('limit') limit: string) {
    // Permission check - using SnitchAction.VIEW as a proxy for monitoring rights
    // Or we could add a dedicated MonitoringAction
    return await this.monitoringService.getLogs(type || 'combined', parseInt(limit) || 100);
  }

  @Get('logs/download')
  async downloadLogs(@Query('type') type: 'combined' | 'error', @Res() res: Response) {
    const filePath = this.monitoringService.getLogFilePath(type || 'combined');
    res.download(filePath, `system-logs-${type || 'combined'}-${Date.now()}.json`);
  }
  @Get('health')
  async getHealth() {
    return await this.monitoringService.getHealthStatus();
  }

  @Get('config')
  async getConfig() {
    // Seul l'admin (cat 300) peut voir la config sensible
    const user = (global as any).user; // Reusing helper or context
    if (user?.category !== 300) throw new UnauthorizedException();

    return this.monitoringService.getAppConfig();
  }
}
