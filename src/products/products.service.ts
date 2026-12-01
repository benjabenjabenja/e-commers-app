import { Injectable,  Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { isUUID } from 'class-validator';
// Prisma
import { PrismaService } from '../prisma/prisma.service.js';
import { Product } from '../generated/prisma/client.js';
// Utils
import { handleErrors } from '../utils/functions.js';
import { 
	DEFAULT_MESSAGES, 
	DEFAULT_TAKE 
} from '../utils/consts.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';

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

	async findByTerm(term: string, { skip, take }: PaginationDto): Promise<Product[]> {

		try {

			const OR = [
				{title: term},
				{slug: term},
			]

			const res = await this._prismaService.product.findMany({
				where: {
					OR,
				},
				skip: skip ?? 0,
				take: take ?? DEFAULT_TAKE
			});

			if(!res){
				handleErrors({
					detail: {
						message: DEFAULT_MESSAGES.NOT_FOUND_PRODUCT_TERM(term)
					}
				}, this._logger.error)
			}

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger.error)
		}
	}

	async findOne(id: string): Promise<Product> {
		try {

			await this._validUUID(id);

			const res = await this._prismaService.product.findUnique({ 
				where: { id }
			});

			if(!res) {// si no hay respuesta válida devolvemos error
				throw handleErrors({
					detail: { 
							message: DEFAULT_MESSAGES.NOT_FOUND_PRODUCT_ID(id)
						}
					}, 
					this._logger.error
				);
			}
			
			this._logger.log(res);

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}
	}

	async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
		
		try {

			await this._validUUID(id);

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

			await this._validUUID(id)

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

	private _validUUID = async (id: string): Promise<void> => {
		if(!isUUID(id)) {// valdiacion de uuid valido
			throw handleErrors({
				detail: { 
						message: DEFAULT_MESSAGES.NOT_VALID_ID(id)
					}
				}, 
				this._logger.error
			);
		}
	}
}
