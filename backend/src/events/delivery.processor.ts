import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import {PrismaService} from '../prisma/prisma.service'

@Processor('webhooks') // This must match the name in your Module
export class DeliveryProcessor extends WorkerHost {

    //Injecting Prisma
    constructor (private PrismaService:PrismaService){
      super();}

    async process(job: Job <any, any, string>): Promise<any>{

    const attemptId=job.data.deliveryAttemptId;

    console.log(`Starting to process webhook delivery attempt ID: ${attemptId}`);
   

    try{
      //Todo: Fetch the full attempt,event and endpoint from PRISMA
      //Generate the HMAC Signature
      //TODO: Send the HTTP request using Axios

      console.log("Webhook delivered Successfully");

      //Update The DeliveryAttempt status to 'Succeeded'
    }
    catch(error){

      console.error(`Webhook delivery failed: `, error.message);

      //Todo: Update the deliveryAttempt Status to 'Failed' and increment 'attempt number'

      //IMPORTANT: throw the error so BULLMQ knows the job failed

      throw error
    }


  }


}