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
import { FileInterceptor } from '@nestjs/platform-express';
import { type Response } from 'express';

// Services
import { FilesService } from './files.service.js';

// Utils
import { FD_KEY_FILE } from '../../utils/consts.js';
import { handleErrors } from '../../utils/functions.js';
import { FILE_FILTER, FILE_NAMER } from './helpers/index.js';
import { ConfigService } from '@nestjs/config';


@Controller('files')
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
