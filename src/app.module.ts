import { Module } from '@nestjs/common';
import { HealthModule } from './health/health.module.js';
import { ConfigModule } from '@nestjs/config';
import { validateEnv } from './config/env.schema.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      cache: true, // guarda em memoria os dados lidos do ENV
      validate: validateEnv,
    }),
    HealthModule,
  ],
})
export class AppModule {}
