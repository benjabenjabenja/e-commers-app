import { Controller, Get } from '@nestjs/common';
import { SeedService } from './seed.service.js';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { VALID_ROLES } from '../auth/interfaces/valid-roles.interfaces.js';
import { GetUserDecorator } from '../auth/decorators/get-user.decorator.js';
import { User } from '../generated/prisma/client.js';


@Controller('seed')
export class SeedController {
	constructor(private readonly seedService: SeedService) {}
	
	@Get()
	async executeSeed(
		@GetUserDecorator() {data: user}: { data: User}
	) {
		return await this.seedService.executeSeed(user);
	}

  
}
