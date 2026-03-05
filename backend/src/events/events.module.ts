import { Module } from '@nestjs/common';
import { EventsController } from './events.controller';
import { EventsService } from './events.service';
import { PrismaModule } from 'src/prisma/prisma.module';
import {BullModule} from '@nestjs/bullmq'
import { DeliveryProcessor } from './delivery.processor';

@Module({
  imports: [PrismaModule,
    BullModule.registerQueue({
      name:'webhooks',
    })
  ],
  controllers: [EventsController],
  providers: [EventsService, DeliveryProcessor]
})
export class EventsModule {}
