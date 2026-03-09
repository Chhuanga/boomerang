import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import {PrismaService} from '../prisma/prisma.service'
import * as crypto from 'crypto';
import axios from 'axios';

@Processor('webhooks') // This must match the name in your Module
export class DeliveryProcessor extends WorkerHost {

    //Injecting Prisma
    constructor (private prisma:PrismaService){
      super();}

    async process(job: Job <any, any, string>): Promise<any>{

    const attemptId=job.data.deliveryAttemptId;

    console.log(`Starting to process webhook delivery attempt ID: ${attemptId}`);
   

    try{
      //Todo: Fetch the full attempt,event and endpoint from PRISMA
        const deliveryAttempt=await this.prisma.deliveryAttempt.findUnique({
          where: {id : attemptId},
          include: {
            endpoint: true,
            event: true,
          }
        })
        if (!deliveryAttempt){
          throw new Error(`Delivery Attempt ${attemptId} not found in the database`)
        }
        
        const message= JSON.stringify(deliveryAttempt.event.payload)
        const secret=deliveryAttempt.endpoint.secret

        const hmac=crypto.createHmac('sha256',secret)
        hmac.update(message)
        const signature=hmac.digest('hex')
        

  
      //TODO: Send the HTTP request using Axios
     
      const response = await axios.post(deliveryAttempt.endpoint.url, deliveryAttempt.event.payload, {
        headers: {
          'Content-Type': 'application/json',
          'x-webhook-signature': signature,
        },
        timeout: 5000,
      });

      console.log("Webhook delivered Successfully");

      //Update The DeliveryAttempt status to 'Succeeded' in the database using Prisma
      await this.prisma.deliveryAttempt.update({
        where: { id: attemptId },
        data: {
          status: 'SUCCEEDED',
          httpStatus: response.status,
          responseBody: JSON.stringify(response.data),
        }
      });
    }
    catch(error){

      console.error(`Webhook delivery failed: `, error.message);

      //Todo: Update the deliveryAttempt Status to 'Failed' and increment 'attempt number'
      await this.prisma.deliveryAttempt.update({
        where: { id: attemptId },
        data: {
          status: 'FAILED',
          httpStatus: error.response?.status || null,
          responseBody: error.response?.data ? JSON.stringify(error.response.data) : error.message,
          attemptNumber: { increment: 1 }
        }
      });

      //IMPORTANT: throw the error so BULLMQ knows the job failed

      throw error
    }


  }


}