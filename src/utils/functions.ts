import { 
    BadRequestException, 
    InternalServerErrorException, 
    Logger
} from "@nestjs/common";
// enum
import { ERROR_CODES_EXCEPTIONS } from "./enums.js";
// const
import { 
    DEFAULT_MESSAGES,
} from "./consts.js";

export function handleErrors(error: any, logger: Logger, context: string = 'service') {
    logger.error(error.detail, context);
    
    if(error.code === ERROR_CODES_EXCEPTIONS.BAD_REQUEST){
        throw new BadRequestException(DEFAULT_MESSAGES.BAD_REQUEST_EXCEPTION(error));
    }

	throw new InternalServerErrorException(DEFAULT_MESSAGES.ERROR_CREATING_PRODUCT);
}

export function getMimeType(mime: string): string {
    return mime.split('/')[1];
}

/* // NO FUNCIONA TODAVIA
export async function saveFileStorage(request: Request, file: File, callback: Function){

    if(!file) {
        return callback( new Error('Error while saving file'), false);
    }

    const folder = join(process.cwd(), DEFAULT_STATIC_FOLDER, DEFAULT_PRODUCTS_FOLDER);
    await mkdir(folder, { recursive: true });

    const extencionFile = file.name.split('.')[file.name.length];
    const filename = `${randomUUID()}.${extencionFile}`;

    await writeFile(
        join(folder, filename),
        Buffer.from(await file.arrayBuffer()),
    );
} 
*/