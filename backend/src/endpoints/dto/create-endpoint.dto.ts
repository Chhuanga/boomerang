import { IsString, IsNotEmpty, IsBoolean, IsArray, IsUrl, IsOptional } from 'class-validator';

export class CreateEndpointDto {
  @IsString()
  @IsNotEmpty()
  projectId: string;

  @IsUrl()
  @IsNotEmpty()
  url: string;

  @IsArray()
  @IsString({ each: true })
  @IsNotEmpty()
  eventTypes: string[];

  @IsBoolean()
  @IsOptional()
  active?: boolean;
}
