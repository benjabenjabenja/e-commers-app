import { 
	Controller,
	 Post, 
	 Body, 
	 Get, 
	 UseGuards,
	 SetMetadata
} from '@nestjs/common';
import { AuthService } from './auth.service.js';
// Guards
import { AuthGuard } from '@nestjs/passport';
import { RolesGuard } from './guards/roles/roles.guard.js';
// DTOs
import { RegisterUserDto } from './dto/register.dto.js';
import { LoginUserDto } from './dto/login.dto.js';
// Decorators
import { 
	Auth,
	GetUserDecorator, 
	RawHeadersDecorator, 
	RolesProtected
} from './decorators/index.js';
// Types
import { type User } from '../generated/prisma/client.js';
// Uitls
import { KEY_VALID_GUARDS, ROLES_API } from '../utils/enums.js';
import { VALID_ROLES } from './interfaces/valid-roles.interfaces.js';
import { ApiResponse } from '@nestjs/swagger';

@Controller('auth')
export class AuthController {

	constructor(private readonly _authService: AuthService) {}

	@Post('register')
	async create(
		@Body() createAuthDto: RegisterUserDto
	) {
		const res = await this._authService.create(createAuthDto);
		console.log(res)
		return res;
	}

	@Post('login')
	async login(
		@Body() loginAuthDto: LoginUserDto
	) {
		const res = await this._authService.login(loginAuthDto);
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

	@Get('route-private-with-roles')
	/* // Una forfma de hacerlo
	@SetMetadata(KEY_VALID_GUARDS.ROLES, [
		ROLES_API.ADMIN, 
		ROLES_API.SUPER_USER
	]) 
	*/
	/* @RolesProtected( // Otra forma de hacerlo
		VALID_ROLES.ADMIN, 
		VALID_ROLES.SUPER_USER
	)
	@UseGuards(AuthGuard(), RolesGuard) */
	@Auth(
		VALID_ROLES.ADMIN, 
		VALID_ROLES.SUPER_USER
	)
	async privateRouteWithRoles(
		@GetUserDecorator() user: { data: User }
	){
		return {
			ok: true,
			message: 'private route 2',
			user: user.data
		}

	}

	@Get()
	@UseGuards(AuthGuard())
	@ApiResponse({
		status: 200,
		example: {
			email: 'string',
			passaword: ':D',
			t: 'jwt token'
		}
	})
	async checkAuthStatus(
		@GetUserDecorator() user: { data: User }
	){
		const res = await this._authService.checkAuthStatus(user.data);
		console.log({res})
		return res;
	}

}
