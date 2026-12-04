import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
// DTOs
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';

@Controller('auth')
export class AuthController {
	
	constructor(private readonly authService: AuthService) {}

	@Post('register')
	async create(
		@Body() createAuthDto: RegisterUserDto
	) {
		const res = await this.authService.create(createAuthDto);
		console.log(res)
		return res;
	}

	@Post('login')
	async login(
		@Body() loginAuthDto: LoginUserDto
	) {
		const res = await this.authService.login(loginAuthDto);
		console.log(res);
		return res;
	}

}
