import { NestFactory } from '@nestjs/core';
import { Logger, ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

// Utils
import { 
	DEAFULT_PREFIX_API, 
	DEFAULT_PORT 
} from './utils/consts.js';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
	const app = await NestFactory.create(AppModule);
	const logger = new Logger('Main');

	app.enableShutdownHooks();

	const prefix: string = DEAFULT_PREFIX_API;
	const PORT = process.env.PORT ?? DEFAULT_PORT

	app.setGlobalPrefix(prefix);

	app.useGlobalPipes(new ValidationPipe({
		whitelist: true,
		forbidNonWhitelisted: true,
		transform: true,
		transformOptions: {
			enableImplicitConversion: true
		}
	}));

	const config = new DocumentBuilder()
		.setTitle('E-COMMERS APP')
		.setDescription('E-COMMERS APP del curso de NESTJS de Fernando Herrera - Udemy')
		.setVersion('1.0')
		.addTag('E-COMMERS')
		.build();
	const documentFactory = () => SwaggerModule.createDocument(app, config);
	SwaggerModule.setup('api', app, documentFactory);


  	await app.listen(PORT);

	logger.log(`App running on ${PORT}`);
}
await bootstrap();
