import { 
	Controller,
	 Post, 
	 Body, 
	 Get, 
	 UseGuards
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
import { AuthGuard } from '@nestjs/passport';
// DTOs
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
// Decorators
import { GetUserDecorator, RawHeadersDecorator } from './decorators/index.js';
// Types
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
		@GetUserDecorator() { data }: { data: User },
		@GetUserDecorator('email') userEmail: { data: string },
		@RawHeadersDecorator() rawHeader: string
	){

		const { data: email } = userEmail;
		
		return {
			ok: true,
			message: `private route`,
			data: email ?? data
		}
	}

	@Get('routeWithRoles')
	@UseGuards(AuthGuard())
	privateRouteWithRoles(
		@GetUserDecorator() user: { data: User }
	){

	}

}
