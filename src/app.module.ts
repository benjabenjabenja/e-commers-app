import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';

// Modules
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module.js';
import { CommonModule } from './common/common.module.js';
import { SeedModule } from './seed/seed.module.js';

// Utils
import { DEFAULT_PUBLIC_FOLDER } from './utils/consts.js';
import { AuthModule } from './auth/auth.module.js';
import { MessagesWsModule } from './messages-ws/messages-ws.module.js';

@Module({
	imports: [
		ConfigModule.forRoot({ isGlobal: true}),
		ServeStaticModule.forRoot({
			rootPath: join(__dirname, '..', DEFAULT_PUBLIC_FOLDER)
		}),
		ProductsModule,
		CommonModule,
		SeedModule,
		AuthModule,
		MessagesWsModule,
	],
	controllers: [],
	providers: [],
})
export class AppModule {}
