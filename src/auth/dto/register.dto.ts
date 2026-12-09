import { ApiProperty } from "@nestjs/swagger";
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
import { VALID_ROLES } from "../interfaces/valid-roles.interfaces.js";

export class RegisterUserDto {

    @ApiProperty({
        description: 'Email con el cual se va a usar para el login, tiene que ser un email valido'
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        description: 'Contrasenia con la cual se va a utilizar para el login',
        maxLength: VALIDATORS_PASSORD.MAX_LENGTH,
        minLength: VALIDATORS_PASSORD.MIN_LENGTH,
        pattern: VALIDATORS_PASSORD.MESSAGE_PATTERN
    })
    @IsString()
    @MinLength(VALIDATORS_PASSORD.MIN_LENGTH)
    @MaxLength(VALIDATORS_PASSORD.MAX_LENGTH)
    @Matches(
        VALIDATORS_PASSORD.PATTERN, {
            message: VALIDATORS_PASSORD.MESSAGE_PATTERN
        }
    )
    password: string;

    @ApiProperty({
        description: 'Nombre completo del usuario',
        nullable: false
    })
    @IsString()
    @MinLength(MIN_NUMBER)
    fullName: string;

    @ApiProperty({
        description: 'Roles del usuario, si no se envia se crea con rol [NORMAL] - Siempre se crea con ese rol, por eso no esta en los ejemplos',
        isArray: true,
        nullable: true,
        example: [VALID_ROLES.ADMIN, VALID_ROLES.SUPER_USER]
    })
    @IsOptional()
    @IsArray()
    roles?:string[];
}