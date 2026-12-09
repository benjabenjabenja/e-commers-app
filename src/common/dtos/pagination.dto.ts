import { ApiProperty } from "@nestjs/swagger";
import { IsNumber, IsOptional, IsPositive } from "class-validator";
import { DEFAULT_TAKE } from "../../utils/consts.js";


export class PaginationDto {

    @ApiProperty({
        default: 0,
        description: 'Cantidad de productos'
    })
    @IsOptional()
    @IsPositive()
    take?: number;

    @ApiProperty({
        default: DEFAULT_TAKE,
        description: 'Cantidad de productos a saltar'
    })
    @IsOptional()
    @IsNumber()
    skip?: number;
    
}