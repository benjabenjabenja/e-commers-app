import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";
// Utils
import { VALIDATORS_PASSORD } from "../../utils/consts.js";

export class LoginUserDto {
    @IsEmail()
    email: string;

    @IsString()
    password: string;
}