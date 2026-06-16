import { Controller, Post, Body, UseGuards, Req } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { ServicesService } from './services.service';
import { CreateServiceDto } from './dto/create-service.dto';

@ApiTags('services')
@Controller('services')
export class ServicesController {
    constructor(private servicesService: ServicesService) {}

    @Post()
    @ApiBearerAuth()
    @UseGuards(AuthGuard('jwt'))
    create(@Body() dto: CreateServiceDto, @Req() req) {
        return this.servicesService.create(dto, req.user.id);
    }
}