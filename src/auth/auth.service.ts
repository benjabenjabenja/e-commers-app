import { BadRequestException, Inject, Injectable, Logger, UnauthorizedException } from '@nestjs/common';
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
	DEFAULT_MESSAGES, 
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

			const res = await this._prismaService.user.create({
				data: user,
				omit: {
					password: true
				}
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

	async login({ email, password }: LoginUserDto): Promise<{email: string, password: string} | undefined> {

		try {

			const { 
				email: emailDb, 
				password: passwordDb
			} = await this._prismaService.user.findUniqueOrThrow({
				where: {
					email
				}
			})

			const compare = bcrypt.compareSync(password, passwordDb);

			if(!emailDb) {
				throw handleErrors(
					new UnauthorizedException(DEFAULT_MESSAGES.USER_UNAUTHORIZE), 
					this._logger,
					LOGGER_SERVICES_TYPES.AUTH
				);
			}

			if(!compare) {
				throw handleErrors(
					new UnauthorizedException(DEFAULT_MESSAGES.USER_UNAUTHORIZE), 
					this._logger,
					LOGGER_SERVICES_TYPES.AUTH
				);
			}

			return {
				email,
				password: DEFAULT_SMILE_FACE
			}
			
		} catch (error) {
			throw handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH)
		}
	}

}
