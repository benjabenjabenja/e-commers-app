import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule, type JwtSignOptions } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from '../prisma/prisma.module.js';

import { AuthService } from './auth.service.js';
import { AuthController } from './auth.controller.js';

import { JwtStategy } from './strategy/jwt.strategy.js';

// Utils
import { 
	DEFAULT_STRATEGY_JWT,
	DEFAULT_SIGN_OPTION,
	DEFAULT_KEY_JWT
 } from '../utils/consts.js';

@Module({
	controllers: [AuthController],
	providers: [
		AuthService,
		JwtStategy
	],
	imports: [
		ConfigModule,
		PassportModule.register({
			defaultStrategy: DEFAULT_STRATEGY_JWT
		}),
		JwtModule.registerAsync({
			imports: [ConfigModule],
			inject: [ConfigService],
			useFactory: (configService: ConfigService) => {
				return {
					secret: configService.get(DEFAULT_KEY_JWT) ?? undefined,
					signOptions: DEFAULT_SIGN_OPTION as JwtSignOptions
				}
			}
		}),
		
		PrismaModule,
	],
	exports: [
		JwtStategy,
		PassportModule,
		JwtModule,
		AuthService
	]
})
export class AuthModule {}
