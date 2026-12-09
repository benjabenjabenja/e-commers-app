import { 
	Controller, 
	Get, 
	Post, 
	Body, 
	Patch, 
	Param, 
	Delete,
	ParseUUIDPipe,
	Query
} from '@nestjs/common';
import { ApiResponse, ApiTags } from '@nestjs/swagger';
import { User } from '../generated/prisma/client.js';

// DTOs
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { PaginationDto } from '../common/dtos/pagination.dto.js';
// Decorators
import { Auth, GetUserDecorator } from '../auth/decorators/index.js';
// Service
import { ProductsService } from './products.service.js';
// Utils
import { KEY_API_TAG } from '../utils/enums.js';
import { API_RESPONSES } from '../utils/consts.js';

@ApiTags(KEY_API_TAG.PRODUCTS)
@Controller('products')
@Auth()
export class ProductsController {
  constructor(private readonly _productsService: ProductsService) {}

	@Post()
	@ApiResponse(API_RESPONSES[201])
	@ApiResponse(API_RESPONSES[400])
	@ApiResponse(API_RESPONSES[403])
	@ApiResponse(API_RESPONSES[500])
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
