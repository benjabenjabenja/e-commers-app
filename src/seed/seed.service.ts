import { Inject, Injectable, Logger } from '@nestjs/common';
import { ProductsService } from '../products/products.service.js';
import { handleErrors } from '../utils/functions.js';

@Injectable()
export class SeedService {

	private _logger: Logger = new Logger('SeedService');

	constructor(
		@Inject()
		private readonly _productsService: ProductsService
	) {}

	async executeSeed(): Promise<boolean> {

		try {

			const res = await this._productsService.clearDatabase();

			return res;
			
		} catch (error) {
			throw  handleErrors(error, this._logger.error);
		}
		
	}
  
	private _createDatabase = async () => {


	}
}
