import { Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Module({
  providers: [PrismaService],
  exports: [PrismaService] //exports is used so that EventService can inject it
})
export class PrismaModule {}
