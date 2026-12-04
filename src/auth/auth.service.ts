import { Inject, Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import bcrypt from 'bcrypt';

import { User } from '../generated/prisma/client.js';
// DTOs
import { LoginUserDto, RegisterUserDto } from './dto/index.js';
// Utils
import { 
	LOGGER_SERVICES_TYPES, 
	ROLES_API 
} from '../utils/enums.js';
import { handleErrors } from '../utils/functions.js';
import { 
	DEFAULT_ENCRYPT_SALT_OR_ROUND, 
	DEFAULT_SMILE_FACE 
} from '../utils/consts.js';

@Injectable()
export class AuthService {

	private readonly _logger = new Logger(LOGGER_SERVICES_TYPES.AUTH);

	constructor(
		@Inject()
		private readonly _prismaService: PrismaService
	){}

	async create({password, email, fullName, roles = [], ...dto}: RegisterUserDto): Promise<User | undefined> {
		try {

			const user = {
				...dto,
				roles: [
					...(roles ? roles : []),
					ROLES_API.NORMAL
				],
				email,
				full_name: fullName,
				password: bcrypt.hashSync(password, DEFAULT_ENCRYPT_SALT_OR_ROUND)
			} as any;

			const {
				password: dbPassword, 
				...res
			} = await this._prismaService.user.create({
				data: user
			});

			return {
				...res,
				password: DEFAULT_SMILE_FACE
			} as User
			
		} catch (error) {
			this._logger.error(error)
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH);
		}
	}

	async login({ email, password }: LoginUserDto) {

		try {
			
		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH)
		}
	}

}
