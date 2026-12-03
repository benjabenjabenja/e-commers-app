import { IsNumber, IsOptional, IsPositive } from "class-validator";


export class PaginationDto {

    @IsOptional()
    @IsPositive()
    take?: number;

    @IsOptional()
    @IsNumber()
    skip?: number;
    
}