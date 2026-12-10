import { Module } from '@nestjs/common';
import { FilesService } from './files.service.js';
import { FilesController } from './files.controller.js';
import { AuthModule } from '../../auth/auth.module.js';

@Module({
	controllers: [FilesController],
	providers: [
		FilesService,
		AuthModule
	],
})
export class FilesModule {}
