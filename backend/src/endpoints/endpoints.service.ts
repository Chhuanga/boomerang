import { Injectable } from '@nestjs/common';
import { CreateEndpointDto } from './dto/create-endpoint.dto';
import { UpdateEndpointDto } from './dto/update-endpoint.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as crypto from 'crypto'
@Injectable()
export class EndpointsService {
  constructor(private prisma: PrismaService){}

  async create(createEndpointDto: CreateEndpointDto) {
    const secret= crypto.randomBytes(32).toString('hex')
    const endpoint=await this.prisma.endpoint.create({
      data:{
        projectId:createEndpointDto.projectId,
        url:createEndpointDto.url,
        eventTypes:createEndpointDto.eventTypes,
        secret: secret,
        active:createEndpointDto.active
      }
    })
    return(endpoint)
    
  }
    

  findAll() {
    const endpoint=await this.prisma.endpoint.findMany()
    
    
    return `This action returns all endpoints`;
  }

  async findOne(id: string) {
    const endpoint=await this.prisma.endpoint.findUnique({
      where:{
        id: id,


      }

    })
    
    
    return endpoint;
  }
 

  update(id: number, updateEndpointDto: UpdateEndpointDto) {
    return `This action updates a #${id} endpoint`;
  }

  remove(id: number) {
    return `This action removes a #${id} endpoint`;
  }



}
