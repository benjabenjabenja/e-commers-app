import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

// Utils
import { 
	DEAFULT_PREFIX_API, 
	DEFAULT_PORT 
} from './utils/consts.js';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);

	app.enableShutdownHooks();

	const prefix: string = DEAFULT_PREFIX_API;

	app.setGlobalPrefix(prefix);

	app.useGlobalPipes(new ValidationPipe({
		whitelist: true,
		forbidNonWhitelisted: true,
		transform: true,
		transformOptions: {
			enableImplicitConversion: true
		}
	}));

  await app.listen(process.env.PORT ?? DEFAULT_PORT);
}
await bootstrap();
