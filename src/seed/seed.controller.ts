import { Controller, Get } from '@nestjs/common';
import { SeedService } from './seed.service.js';
import { Auth } from '../auth/decorators/auth.decorator.js';
import { VALID_ROLES } from '../auth/interfaces/valid-roles.interfaces.js';


@Controller('seed')
export class SeedController {
	constructor(private readonly seedService: SeedService) {}
	
	@Get()
	@Auth(VALID_ROLES.ADMIN)
	async executeSeed() {
		return await this.seedService.executeSeed();
	}

  
}
