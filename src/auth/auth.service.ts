import { 
	Inject, 
	Injectable, 
	InternalServerErrorException, 
	Logger, 
	UnauthorizedException 
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';

import { User } from '../generated/prisma/client.js';

// DTOs
import { LoginUserDto, RegisterUserDto } from './dto/index.js';
// Interface
import { JwtPayload } from './interfaces/jwt-payload.interface.js';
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
		private readonly _prismaService: PrismaService,
		private readonly _jwtService: JwtService
	){}

	async create({password, email, fullName, roles = [], ...dto}: RegisterUserDto): Promise<User & {t: string} | undefined> {
		try {

			const user = {
				...dto,
				roles: [
					...(roles ? roles : []),
					ROLES_API.NORMAL
				],
				email: email.toLowerCase(),
				full_name: fullName,
				password: bcrypt.hashSync(password, DEFAULT_ENCRYPT_SALT_OR_ROUND)
			} as any;

			const res = await this._prismaService.user.create({
				data: user,
				omit: {
					password: true
				}
			});

			const token = this._getJwtToken({ email, roles });

			return {
				...res,
				password: DEFAULT_SMILE_FACE,
				t: token
			}
			
		} catch (error) {
			this._logger.error(error)
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH);
		}
	}

	async login({ email, password }: LoginUserDto): Promise<{email: string, password: string, t: string} | undefined> {

		try {

			const { 
				email: emailDb, 
				password: passwordDb, 
				roles = []
			} = await this._prismaService.user.findUniqueOrThrow({
				where: {
					email: email.toLowerCase()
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

			const token = this._getJwtToken({ email, roles });

			return {
				email,
				password: DEFAULT_SMILE_FACE,
				t: token 
			}
			
		} catch (error) {
			throw handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH)
		}

	}

	private _getJwtToken(payload: JwtPayload): string {
		const t = this._jwtService.sign(payload);
		return t;
	}

	async dropTableUsers(): Promise<void>{
		try {

			await this._prismaService.user.deleteMany({ where: {} });
			
		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH)
		}
	}

	async createSeedUsers(users: Omit<User, "id">[]): Promise<any> {

		try {

			const res = await this._prismaService.user.createManyAndReturn({
				data: users.map(
					(u: Omit<User, "id">) => ({
						...u,
						password: bcrypt.hashSync(u.password, DEFAULT_ENCRYPT_SALT_OR_ROUND)
					})
				)
			});

			if(!res){
				throw new InternalServerErrorException(DEFAULT_MESSAGES.INTERNAL_SERVER_ERROR)
			}

			return !!res ? res : []
			
		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.AUTH)
		}
	}

	async checkAuthStatus(user: User){

		const { roles, email } = user;

		const token = this._getJwtToken({ email, roles });

			return {
				email,
				password: DEFAULT_SMILE_FACE,
				t: token 
			}
	}

}
