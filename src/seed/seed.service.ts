import { Inject, Injectable, Logger } from '@nestjs/common';
import { ProductsService } from '../products/products.service.js';
import { handleErrors } from '../utils/functions.js';
import { initialData } from '../utils/seed.js';
import { CreateProductDto } from '../products/dto/create-product.dto.js';
import { Product } from '../generated/prisma/client.js';

@Injectable()
export class SeedService {

	private _logger: Logger = new Logger('SeedService');

	constructor(
		@Inject()
		private readonly _productsService: ProductsService
	) {}

	async executeSeed(): Promise<boolean> {

		try {

			const res = await this._createDatabase(initialData.products);
			this._logger.log({ res });
			return !!res;
			
		} catch (error) {
			throw  handleErrors(error, this._logger.error);
		}
		
	}
  
	private _createDatabase = async (products: CreateProductDto[]) => {
		
		let newData: Promise<Product>[] = [];
		
		try {

			await this._productsService.clearDatabase();

			products.forEach( (p: CreateProductDto) => {
				newData.push(
					this._productsService.create(p)
				);
			});

			const res = await Promise.all(newData);
			return res;

		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}

	}
}
