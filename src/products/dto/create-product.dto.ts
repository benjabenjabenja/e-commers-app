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
    VALID_TYPES_ACCEPTES_SHIRTS
} from "../../utils/consts.js";
import { ProductImage } from "../entities/product-image.entity.js";

export class CreateProductDto {
    @IsString()
    @MinLength(MIN_NUMBER) // 1
    title: string;

    @IsPositive()
    @IsNumber()
    @IsOptional()
    price?: number;

    @IsString()
    @IsOptional()
    description?: string;

    @IsString()
    @IsOptional()
    slug?: string;

    @IsInt()
    @IsPositive()
    @IsOptional()
    stock?: number;
    
    @IsArray()
    @IsString({ each: true })
    sizes: string[];

    @IsString()
    @IsIn(VALID_GENDERS_ACCEPTED)// 'men'|'women'|'kid'|'unisex'
    gender: string; 

    @IsString({ each: true})
    @IsArray()
    @IsOptional()
    images?: string[];

    @IsString({ each: true })
    @IsArray()
    @IsOptional()
    tags: string[];

    @IsString()
    @IsIn(VALID_TYPES_ACCEPTED)// 'shirts'|'pants'|'hoodies'|'hats'
    type: string;
}
