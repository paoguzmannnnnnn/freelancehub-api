import { IsString, IsNumber, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateServiceDto {
    @ApiProperty({ example: 'Diseño de logo profesional' })
    @IsString()
    @IsNotEmpty()
    title: string;

    @ApiProperty({ example: 'Diseño' })
    @IsString()
    @IsNotEmpty()
    category: string;

    @ApiProperty({ example: 'Incluye 3 propuestas y revisiones ilimitadas' })
    @IsString()
    @IsNotEmpty()
    description: string;

    @ApiProperty({ example: 150 })
    @IsNumber()
    @IsNotEmpty()
    price: number;
}