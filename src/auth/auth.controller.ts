import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service.js';
// DTOs
import { ResgisterUserDto } from './dto/register.dto.js';

@Controller('auth')
export class AuthController {
	constructor(private readonly authService: AuthService) {}

	@Post('register')
	async create(
		@Body() createAuthDto: ResgisterUserDto
	) {
		const res = await this.authService.create(createAuthDto);
		return res;
	}

}
