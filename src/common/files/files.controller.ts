import { 
	BadRequestException,
	Controller, 
	Get, 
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

@Controller('files')
export class FilesController {
  	constructor(
		private readonly _filesService: FilesService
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
		@UploadedFile(ParseFilePipe) file: File
	) {
		if(!file) {
			throw handleErrors(
				new BadRequestException('Make sure that is an image'), 
				console.error
			);
		}
		
		return await this._filesService.uploadFile(file);
	}

}
