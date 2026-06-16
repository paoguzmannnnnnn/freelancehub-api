import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Service } from './service.entity';
import { CreateServiceDto } from './dto/create-service.dto';

@Injectable()
export class ServicesService {
    constructor(
        @InjectRepository(Service)
        private serviceRepo: Repository<Service>,
    ) {}

    findAll() {
        return this.serviceRepo.find({ relations: { provider: true } });
    }

    create(dto: CreateServiceDto, userId: number) {
        const service = this.serviceRepo.create({
        ...dto,
        provider: { id: userId },
        });
        return this.serviceRepo.save(service);
    }
}