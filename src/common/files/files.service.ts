import { 
	BadRequestException, 
	Injectable, 
	Logger 
} from '@nestjs/common';
import { join } from 'node:path';
import { existsSync } from 'node:fs';

// Utils
import { LOGGER_SERVICES_TYPES } from '../../utils/enums.js';
import { handleErrors } from '../../utils/functions.js';
import { 
	DEFAULT_PRODUCTS_FOLDER, 
	DEFAULT_STATIC_FOLDER 
} from '../../utils/consts.js';

@Injectable()
export class FilesService {

	private _logger: Logger = new Logger(LOGGER_SERVICES_TYPES.FILE);

	async uploadFile(file: File): Promise<string> {

		try {

			this._logger.log({ file })
			return file.name;

		} catch (error) {
			throw handleErrors(error, this._logger.error);

		}

	}

	async findFile(fileName: string) {

		try {

			const path = `../../${DEFAULT_STATIC_FOLDER}/${DEFAULT_PRODUCTS_FOLDER}`;
			const folder = join(
				__dirname,
				path,
				fileName
			);

			if(!existsSync(folder)) {
				throw handleErrors(
					new BadRequestException('No image provide'), 
					this._logger.error
				);
			}

			return folder;
			
		} catch (error) {
			throw handleErrors(error, this._logger.error);
		}

	}
}
