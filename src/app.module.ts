import { Module } from '@nestjs/common';

// Modules
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true}),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
