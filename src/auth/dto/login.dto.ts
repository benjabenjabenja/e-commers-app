import { IsEmail, IsString, Matches, MaxLength, MinLength } from "class-validator";
// Utils
import { VALIDATORS_PASSORD } from "../../utils/consts.js";

export class LoginUserDto {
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
}