import { Controller, Get } from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { User } from '../generated/prisma/client.js';

// Services
import { SeedService } from './seed.service.js';

// Decorators
import { GetUserDecorator } from '../auth/decorators/get-user.decorator.js';
// import { Auth } from '../auth/decorators/auth.decorator.js';

// Interface
// import { VALID_ROLES } from '../auth/interfaces/valid-roles.interfaces.js';

// Utils
import { KEY_API_TAG } from '../utils/enums.js';

@ApiTags(KEY_API_TAG.SEED)
@Controller('seed')
export class SeedController {
	constructor(private readonly seedService: SeedService) {}
	
	@Get()
	@ApiResponse({ status: 200, example: 'true/false', type: 'boolean'})
	async executeSeed(
		@GetUserDecorator() {data: user}: { data: User}
	) {
		return await this.seedService.executeSeed(user);
	}

}
