import { Controller, Get } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';

@ApiTags('public')
@Controller('public')
export class PublicController {
  constructor(private servicesService: ServicesService) {}

  @Get('services')
  findAll() {
    return this.servicesService.findAll();
  }
}