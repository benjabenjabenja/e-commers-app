import { 
	BadRequestException,
	Controller, 
	Get, 
	Logger, 
	Param, 
	ParseFilePipe,
	Post, 
	Res, 
	UploadedFile, 
	UseInterceptors, 
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FileInterceptor } from '@nestjs/platform-express';
import { ApiTags } from '@nestjs/swagger';
import { type Response } from 'express';
// Helpers
import { FILE_FILTER, FILE_NAMER } from './helpers/index.js';
// Services
import { FilesService } from './files.service.js';
// Utils
import { FD_KEY_FILE } from '../../utils/consts.js';
import { handleErrors } from '../../utils/functions.js';
import { KEY_API_TAG } from '../../utils/enums.js';
import { Auth } from '../../auth/decorators/auth.decorator.js';

@ApiTags(KEY_API_TAG.FILES)
@Controller('files')
@Auth()
export class FilesController {
  	constructor(
		private readonly _filesService: FilesService,
		private readonly _configService: ConfigService
	) {}

	@Get('product/:fileName')
	async findOneImage(
		@Param('fileName') fileName: string,
		@Res() res: Response
	){

		const folder = await this._filesService.findFile(fileName);
		res.sendFile(folder);

	}

	@Post('product')
	@UseInterceptors(
		FileInterceptor(FD_KEY_FILE, {
			fileFilter: FILE_FILTER,
			storage: FILE_NAMER
		}),
	)
	async uploadProductFile(
		@UploadedFile(ParseFilePipe) file: { filename: string }
	) {
		if(!file) {
			throw handleErrors(
				new BadRequestException('Make sure that is an image'), 
				new Logger('FilesService')
			);
		}
		const secureUrl = `${this._configService.get('HOST_API')}/files/products/${file.filename}`
		return { secureUrl }//await this._filesService.uploadFile(file);
	}

}
