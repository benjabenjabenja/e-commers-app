import { Injectable,  Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
// Prisma
import { PrismaService } from '../prisma/prisma.service.js';
import { Product } from '../generated/prisma/client.js';
// Utils
import { handleErrors } from '../utils/functions.js';
import { 
	DEFAULT_MESSAGES, 
	DEFAULT_TAKE 
} from '../utils/consts.js';

@Injectable()
export class ProductsService {

	private _logger = new Logger('ProductsService');

	constructor(
		private readonly _prismaService: PrismaService
	){}

	async create(createProductDto: CreateProductDto): Promise<Product> {
		try {

			const data = this._mapProductToDatabase(createProductDto);

			const res = await this._prismaService.product.create({
				data
			});

			this._logger.log(res);

			return res;

		} catch (error) {
			this._logger.error(error);
			throw handleErrors(error, this._logger.error);
		}
	}

	async findAll(skip: number = 0, take: number = DEFAULT_TAKE): Promise<Product[]> {

		try {

			const res = await this._prismaService.product.findMany({
				skip, 
				take
			});
			this._logger.log(res);
			return res;

		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}

	}

	async findOne(id: string): Promise<Product> {
		try {

			const res = await this._prismaService.product.findUnique({ 
				where: { id }
			});

			this._logger.log(res);

			if(!res) {
				throw handleErrors({
					detail: { 
							message: DEFAULT_MESSAGES.NOT_FOUND_PRODUCT 
						}
					}, 
					this._logger.log
				);
			}

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}
	}

	async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {

		try {

			const res  = await this._prismaService.product.update({ 
				data: updateProductDto,
				where: { id }
			});

			this._logger.log(res);

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}
	}

	async remove(id: string): Promise<boolean> {
		try {

			const res = await this._prismaService.product.delete({ 
				where: { 
					id 
				}
			});

			this._logger.log({'delete: ': res});

			return !!res;

		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}
	}

	private _mapProductToDatabase = (product: CreateProductDto): CreateProductDto => {

		const sizesMapped = product.sizes.map( s => s.toUpperCase() );
			
		if(!product.slug){
			product.slug = product.title.toLocaleLowerCase()
										.split(' ')
										.join('_')
										.replaceAll("'", "");
		}

		return { 
			...product, 
			sizes: sizesMapped 
		}
	}
}
