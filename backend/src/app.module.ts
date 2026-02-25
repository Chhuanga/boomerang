import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhooksModule } from './webhooks/webhooks.module';
import { EventsModule } from './events/events.module';

@Module({
  imports: [WebhooksModule, EventsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
