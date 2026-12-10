import { IsString, minLength, MinLength } from "class-validator";
import { MIN_NUMBER } from "../../utils/consts.js";

export class NewMessageDto {
    @IsString()
    @MinLength(MIN_NUMBER)
    id: string;

    @IsString()
    @MinLength(MIN_NUMBER)
    message: string;
}