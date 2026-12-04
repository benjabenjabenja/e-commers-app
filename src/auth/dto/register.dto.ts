import { 
    IsArray,
    IsEmail, 
    IsOptional, 
    IsString, 
    Matches, 
    MaxLength, 
    MinLength 
} from "class-validator";
// Utils
import { MIN_NUMBER, VALIDATORS_PASSORD } from "../../utils/consts.js";

export class ResgisterUserDto {

    @IsString()
    @IsEmail()
    email: string;

    @IsString()
    @MinLength(VALIDATORS_PASSORD.MIN_LENGTH)
    @MaxLength(VALIDATORS_PASSORD.MAX_LENGTH)
    @Matches(
        VALIDATORS_PASSORD.PATTERN, {
            message: VALIDATORS_PASSORD.MESSAGE_PATTERN
        }
    )
    password: string;

    @IsString()
    @MinLength(MIN_NUMBER)
    fullName: string;

    @IsOptional()
    @IsArray()
    roles?:string[];
}