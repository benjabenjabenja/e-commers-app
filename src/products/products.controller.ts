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

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

	@Post()
	async create(
		@Body() createProductDto: CreateProductDto
	) {
		return await this.productsService.create(createProductDto);
	}

	@Get()
	async findAll(
		@Query() pagination: PaginationDto
	) {
		const {skip, take} = pagination;
		return await this.productsService.findAll(skip, take);
	}

	@Get(':id')
	async findOne(
		@Param('id', ParseUUIDPipe) id: string
	) {
		return await this.productsService.findOne(id);
	}

	@Patch(':id')
	update(
		@Param('id', ParseUUIDPipe) id: string, 
		@Body() updateProductDto: UpdateProductDto
	) {
		return this.productsService.update(id, updateProductDto);
	}

	@Delete(':id')
	async remove(
		@Param('id', ParseUUIDPipe) id: string
	) {
		const res = await this.productsService.remove(id);
		console.log({deleted: res});
	}
}
