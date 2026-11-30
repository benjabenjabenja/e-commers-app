import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
// Utils
import { DEFAULT_PORT } from './utils/consts.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? DEFAULT_PORT);
}
await bootstrap();
