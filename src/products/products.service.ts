import { Injectable,  Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { isUUID } from 'class-validator';
// Prisma
import { PrismaService } from '../prisma/prisma.service.js';
import { Product, User } from '../generated/prisma/client.js';

// Entities
//import { Product } from './entities/index.js'

// Utils
import { handleErrors } from '../utils/functions.js';
import { 
	DEFAULT_MESSAGES, 
	DEFAULT_TAKE,
	DEFAULT_OMIT_QUERY
} from '../utils/consts.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';
import { LOGGER_SERVICES_TYPES } from '../utils/enums.js';

@Injectable()
export class ProductsService {

	private _logger = new Logger(LOGGER_SERVICES_TYPES.PRODUCT);

	constructor(
		private readonly _prismaService: PrismaService
	){}

	async create(createProductDto: CreateProductDto, user: User): Promise<Product> {
		Logger.log({user })
		try {

			const { images = [], ...product } = createProductDto;

			const data = this._mapProductToDatabase(product) as CreateProductDto

			const { id } = user;
			
			const res = await this._prismaService.product.create({
				data: {
					...data,
					images: {
						create: images.map( url => ({ url }))
					},
					userId: id
				}
			});

			return res;

		} catch (error) {
			this._logger.error(error);
			throw handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.PRODUCT);
		}
	}

	async findAll(skip: number = 0, take: number = DEFAULT_TAKE): Promise<Product[]> {

		try {

			const res = await this._prismaService.product.findMany({
				skip, 
				take,
				include: DEFAULT_OMIT_QUERY
			});

			this._logger.log(res);

			return res;

		} catch (error) {
			throw handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.PRODUCT);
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
				take: take ?? DEFAULT_TAKE,
				include: DEFAULT_OMIT_QUERY
			});

			if(!res){
				handleErrors({
					detail: {
						message: DEFAULT_MESSAGES.NOT_FOUND_PRODUCT_TERM(term)
					}
				}, this._logger)
			}

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger)
		}
	}

	async findOne(id: string): Promise<Product> {
		try {

			await this._validUUID(id);

			const res = await this._prismaService.product.findUnique({ 
				where: { id },
				include: DEFAULT_OMIT_QUERY
			});

			if(!res) {// si no hay respuesta válida devolvemos error
				throw handleErrors({
					detail: { 
							message: DEFAULT_MESSAGES.NOT_FOUND_PRODUCT_ID(id)
						}
					}, 
					this._logger
				);
			}
			
			this._logger.log(res);

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger);
		}
	}

	async update(id: string, updateProductDto: UpdateProductDto): Promise<Product> {
		
		try {

			await this._validUUID(id);

			const { images = [], ...product} = updateProductDto;

			const data = this._mapProductToDatabase(product);

			/* 
			const res  = await this._prismaService.product.update({ 
				data: {
					...data,
					images: images?.length > 0 ? {
						deleteMany: {},
						create: images.map((url) => ({ url }))
					} : {}
				},
				where: { id }
			}); 
			*/

			const res = await this._prismaService.$transaction(async tx => (
				await this._transacctionCb({ ...data, images}, id, tx)
			) )

			this._logger.log(res);

			return res;
			
		} catch (error) {
			throw handleErrors(error, this._logger);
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
			throw handleErrors(error, this._logger);
		}
	}

	clearDatabase = async () => {

		try {
			
			const { count, ...res } = await this._prismaService.product.deleteMany({
				where: {}
			})
	
			this._logger.log({ rowsDeleted: count});
	
			return !!res;
		} catch (error) {
			handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.PRODUCT)
		}
	}

	private _transacctionCb = async ({images = [], ...payload }: UpdateProductDto, id: string, tx: any ) => {

		const product = await tx.product.update({ 
			data: {
				...payload,
				images: images?.length > 0 ? {
					deleteMany: {},
					create: images.map((url) => ({ url }))
				} : {}
			},
			where: { id }
		});

		return product;
	}

	private _mapProductToDatabase = (product: CreateProductDto | UpdateProductDto): CreateProductDto | UpdateProductDto => {

		const sizesMapped = product.sizes && product.sizes.map( s => s.toUpperCase() );
			
		if(!product.slug){
			product.slug = this._mapSlug(product as CreateProductDto);
		}

		return { 
			...product, 
			sizes: sizesMapped 
		} as CreateProductDto | UpdateProductDto
	}

	private _mapSlug = (product: CreateProductDto | UpdateProductDto): string => {

		let p: any = {
			...product
		};

		if(!p.slug && !!p.title){
			p.slug = p?.title.toLocaleLowerCase()
								.split(' ')
								.join('_')
								.replaceAll("'", "");
		}

		return p.slug
	}

	private _validUUID = async (id: string): Promise<void> => {
		if(!isUUID(id)) {// valdiacion de uuid valido
			throw handleErrors({
				detail: { 
						message: DEFAULT_MESSAGES.NOT_VALID_ID(id)
					}
				}, 
				this._logger
			);
		}
	}
}
