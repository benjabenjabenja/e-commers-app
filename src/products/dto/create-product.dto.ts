import { 
    IsArray, 
    IsIn, 
    IsInt, 
    IsNumber, 
    IsOptional, 
    IsPositive, 
    IsString, 
    MinLength 
} from "class-validator";
// Utils 
import { 
    MIN_NUMBER, 
    VALID_GENDERS_ACCEPTED,
    VALID_TYPES_ACCEPTED,
} from "../../utils/consts.js";
import { ApiProperty } from "@nestjs/swagger";

export class CreateProductDto {
    @ApiProperty({
        description:'Nombre del producto',
        uniqueItems: true
    })
    @IsString()
    @MinLength(MIN_NUMBER) // 1
    title: string;

    @ApiProperty({
        nullable: true
    })
    @IsPositive()
    @IsNumber()
    @IsOptional()
    price?: number;

    @ApiProperty({
         nullable: true
    })
    @IsString()
    @IsOptional()
    description?: string;

    @ApiProperty({
        nullable: true
    })
    @IsString()
    @IsOptional()
    slug?: string;

    @ApiProperty({
        nullable: true
    })
    @IsInt()
    @IsPositive()
    @IsOptional()
    stock?: number;
    
    @ApiProperty({ nullable: false })
    @IsArray()
    @IsString({ each: true })
    sizes: string[];

    @ApiProperty({ nullable: false})
    @IsString()
    @IsIn(VALID_GENDERS_ACCEPTED)// 'men'|'women'|'kid'|'unisex'
    gender: string; 

    @ApiProperty({
        nullable: true
    })
    @IsString({ each: true})
    @IsArray()
    @IsOptional()
    images?: string[];

    @ApiProperty({ nullable: false })
    @IsString({ each: true })
    @IsArray()
    @IsOptional()
    tags: string[];

    @ApiProperty({ nullable: false})
    @IsString()
    @IsIn(VALID_TYPES_ACCEPTED)// 'shirts'|'pants'|'hoodies'|'hats'
    type: string;
}
