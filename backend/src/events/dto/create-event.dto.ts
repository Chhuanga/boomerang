import { IsString, IsNotEmpty, IsObject } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  projectId: string; // The project this event belongs to
  
  @IsString()
  @IsNotEmpty()
  type: string; // E.g., 'user.created' or 'payment.succeeded'

  @IsObject()
  @IsNotEmpty()
  payload: Record<string, any>; // The actual JSON data being sent
}
