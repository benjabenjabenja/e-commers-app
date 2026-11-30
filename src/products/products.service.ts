import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
// Prisma
import { PrismaService } from '../prisma/prisma.service.js';
import { handleErrors } from '../utils/functions.js';

@Injectable()
export class ProductsService {

	private _logger = new Logger('ProductsService');

	constructor(
		private readonly _prismaService: PrismaService
	){}

	async create(createProductDto: CreateProductDto) {
		try {

			const sizesMapped = createProductDto.sizes.map( s => s.toUpperCase() );
			
			if(!createProductDto.slug){
				createProductDto.slug = createProductDto.title.toLocaleLowerCase().split(' ').join('_').replaceAll("'", "");
			}

			const data = { ...createProductDto, sizes: sizesMapped };

			const res = await this._prismaService.product.create({
				data
			});
			console.log({ res });
			return res;
		} catch (error) {
			this._logger.error(error);
			throw handleErrors(error);
		}
	}

	async findAll() {
		return `This action returns all products`;
	}

	async findOne(id: number) {
		return `This action returns a #${id} product`;
	}

	async update(id: number, updateProductDto: UpdateProductDto) {
		return `This action updates a #${id} product`;
	}

	async remove(id: number) {
		return `This action removes a #${id} product`;
	}
}
