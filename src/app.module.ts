import { Module } from '@nestjs/common';
import { AppConfigModule } from '@shared/config/app.config';
import { DatabaseModule } from '@shared/database/database.module';
import { QueueModule } from '@shared/queue/queue.module';
import { HealthModule } from './health/health.module';

@Module({
  imports: [AppConfigModule, DatabaseModule, QueueModule, HealthModule],
})
export class AppModule {}
