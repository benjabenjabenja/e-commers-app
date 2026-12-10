import { Inject, Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { ProductsService } from '../products/products.service.js';
import { CreateProductDto } from '../products/dto/create-product.dto.js';
// Types
import { Product, User } from '../generated/prisma/client.js';
// Utils
import { initialData } from '../utils/seed.js';
import { handleErrors } from '../utils/functions.js';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';
import { AuthService } from '../auth/auth.service.js';

@Injectable()
export class SeedService {

	private _logger: Logger = new Logger(LOGGER_SERVICES_TYPES.SEED);

	constructor(
		@Inject()
		private readonly _productsService: ProductsService,
		private readonly _usersService: AuthService
	) {}

	async executeSeed(user: User) {

		try {

			const { products, users } = initialData;

			const res = await this._createDatabase(products, users, user);
			return !!res;
			
		} catch (error) {
			console.error({ error })
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.SEED);
		}
		
	}
  
	private _createDatabase = async (products: CreateProductDto[], users: Omit<User, "id">[], user: User) => {
		
		let newData: Promise<Product>[] = [];
		
		try {

			await this._productsService.clearDatabase();

			await this._usersService.dropTableUsers(user);

			const resUsers = await this._usersService.createSeedUsers(users)

			this._logger.log({ resUsers, user })

			products.forEach( (p: CreateProductDto) => {
				newData.push(
					this._productsService.create(p, user)
				);
			});

			const res = await Promise.all(newData);

			return {
				...res,
				users: !!resUsers
			};

		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.SEED);
		}

	}

	/* private async _createUsersTable(users: Omit<User, 'id'>[]): Promise<void> {

		try {

			const res = await this._usersService.createSeedUsers(users);

			if(!res) {
				throw new InternalServerErrorException(DEFAULT_MESSAGES.INTERNAL_SERVER_ERROR)
			}
			
		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.SEED);
		}

	} */
}
