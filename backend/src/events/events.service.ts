import { Injectable } from '@nestjs/common';
import {PrismaService}from '../prisma/prisma.service';
import {CreateEventDto} from './dto/create-event.dto';
import {InjectQueue} from '@nestjs/bullmq';  
import {Queue} from 'bullmq'


@Injectable()
export class EventsService {

    //Inject the Prisma Service
    constructor(private prisma: PrismaService,
        //injecting the bullMq queue
        @InjectQueue('webhooks') private readonly webhookQueue: Queue
    ){}

    async create(createEventDto: CreateEventDto){
        
        const event=await this.prisma.event.create({
            data:{
                projectId:createEventDto.projectId,
                type:createEventDto.type,
                payload:createEventDto.payload,
            },
        });
       
        //Find all endpoints for this project

        const activeEndpoints= await this.prisma.endpoint.findMany({
            where: {
                projectId: event.projectId,
                active: true,

            },
        });

        //filter endpoints: Does this endpoint subscribe to this event type
        
        const subscribedEndpoints= activeEndpoints.filter((endpoint)=>
            endpoint.eventTypes.includes(event.type)
        );

        //if no one is subscribed, we  are done
        if (subscribedEndpoints.length==0){
            return event
        }

        //if not we start with the delivery atempt

        const deliveryAttempt=subscribedEndpoints.map((endpoint)=>{
            return this.prisma.deliveryAttempt.create({
                data:{
                eventId: event.id,
                endpointId: endpoint.id,
                status: 'PENDING',
                attemptNumber: 1,}
            })
    });

    const createdAttempts= await Promise.all(deliveryAttempt);

        await Promise.all(
            createdAttempts.map((attempt)=>
                this.webhookQueue.add('webhook', {deliveryAttemptId: attempt.id},
                   {
                    attempts:5,
                    backoff:{type: 'exponential', delay: 5000 }
                   } 
                ))
        )
 



        return event;
    }
}
