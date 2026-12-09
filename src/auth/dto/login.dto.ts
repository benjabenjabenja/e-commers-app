import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsString } from "class-validator";

export class LoginUserDto {
    @ApiProperty({
        description: 'Email del usuario',
        nullable: false
    })
    @IsEmail()
    email: string;

    @ApiProperty({
        description: 'contrasenia del usuario',
        nullable: false
    })
    @IsString()
    password: string;
}