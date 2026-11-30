import { Module } from '@nestjs/common';

// Modules
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module.js';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true}),
		ProductsModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
