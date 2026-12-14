import { Controller, Get } from '@nestjs/common';


export type HealthStatus = {
  status: 'ok';
  uptimeInSecounds: number;
};

@Controller('health')
export class HealthController {
  @Get()
  check(): HealthStatus {
    return {
      status: 'ok',
      uptimeInSecounds: Math.floor(process.uptime())
    };
  }
}
