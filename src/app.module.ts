import { Module } from '@nestjs/common';

// Modules
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module.js';
import { CommonModule } from './common/common.module.js';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true}),
		ProductsModule,
		CommonModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
