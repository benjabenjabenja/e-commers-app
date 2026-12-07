import { 
	Controller,
	 Post, 
	 Body, 
	 Get, 
	 UseGuards, 
	 Req
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from '@nestjs/passport';
import { type Request } from 'express';
// DTOs
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
import { GetUserDecorator } from './decorators/get-user.decorator.js';
import { type User } from '../generated/prisma/client.js';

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

	@Get('private')
	@UseGuards(AuthGuard())
	async testingPrivateRoute(
		// @Req() request: Request
		@GetUserDecorator() { data }: { data: User },
		@GetUserDecorator('email') userEmail: { data: string }
	){

		const { data: email } = userEmail

		console.log({ user: data, userEmail })
		
		return {
			ok: true,
			message: `private route`,
			data: email ?? data
		}
	}

}
