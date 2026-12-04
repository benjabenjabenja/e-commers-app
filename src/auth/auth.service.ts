import { Inject, Injectable, Logger } from '@nestjs/common';
import { ResgisterUserDto } from './dto/register.dto.js';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt';

// Utils
import { 
	LOGGER_SERVICES_TYPES, 
	ROLES_API 
} from '../utils/enums.js';
import { handleErrors } from '../utils/functions.js';
import { DEFAULT_ENCRYPT_SALT_OR_ROUND, DEFAULT_SMILE_FACE } from '../utils/consts.js';

@Injectable()
export class AuthService {

	private readonly _logger = new Logger(LOGGER_SERVICES_TYPES.AUTH);

	constructor(
		@Inject()
		private readonly _prismaService: PrismaService
	){}

	async create({password, roles = [], ...dto}: ResgisterUserDto): Promise<any> {
		try {
			const user = {
				...dto,
				roles: [
					...(roles ? roles : []),
					ROLES_API.NORMAL
				],
				password: bcrypt.hashSync(password, DEFAULT_ENCRYPT_SALT_OR_ROUND)
			}
			const {password: dbPassword, ...res} = await this._prismaService.user.create(user as any);

			return {
				...res,
				password: DEFAULT_SMILE_FACE
			}
			
		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}
	}

}
