import { 
	Controller, 
	Get, 
	Post, 
	Body, 
	Patch, 
	Param, 
	Delete, 
	InternalServerErrorException, 
	ParseUUIDPipe,
	Query
} from '@nestjs/common';

// DTOs
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';

// Service
import { ProductsService } from './products.service.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';
import { Auth, GetUserDecorator } from '../auth/decorators/index.js';
import { User } from '../generated/prisma/client.js';

@Controller('products')
@Auth()
export class ProductsController {
  constructor(private readonly _productsService: ProductsService) {}

	@Post()
	async create(
		@Body() createProductDto: CreateProductDto,
		@GetUserDecorator() {data: user}: { data: User }
	) {
		return await this._productsService.create(createProductDto, user);
	}

	@Get()
	async findAll(
		@Query() pagination: PaginationDto
	) {
		const { skip, take } = pagination;
		return await this._productsService.findAll(skip, take);
	}

	@Get('/search/:term')
	async findByTerm(
		@Param('term') term: string,
		@Query() pagination: PaginationDto
	) {
		return await this._productsService.findByTerm(term, pagination);
	}

	@Get(':id')
	async findOne(
		@Param('id', ParseUUIDPipe) id: string
	) {
		return await this._productsService.findOne(id);
	}

	@Patch(':id')
	update(
		@Param('id', ParseUUIDPipe) id: string, 
		@Body() updateProductDto: UpdateProductDto
	) {
		return this._productsService.update(id, updateProductDto);
	}

	@Delete(':id')
	async remove(
		@Param('id', ParseUUIDPipe) id: string
	) {
		const res = await this._productsService.remove(id);
		console.log({deleted: res});
	}
}
