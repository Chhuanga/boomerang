import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { WebhooksModule } from './webhooks/webhooks.module';
import { EventsModule } from './events/events.module';
import { PrismaModule } from './prisma/prisma.module';
import { DeliveryProcessor} from './events/delivery.processor';
import {BullModule} from '@nestjs/bullmq'

@Module({
  imports: [
    BullModule.forRoot({
      connection:{
        host: 'localhost',
        port: 6379,
        //password:
      },
    }),
    
    WebhooksModule, EventsModule, PrismaModule],
  controllers: [AppController],
  providers: [AppService, DeliveryProcessor],
})
export class AppModule {}
