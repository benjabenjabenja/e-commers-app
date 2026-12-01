import { 
    BadRequestException, 
    InternalServerErrorException 
} from "@nestjs/common";
// enum
import { ERROR_CODES_EXCEPTIONS } from "./enums.js";
import { DEFAULT_MESSAGES } from "./consts.js";

export function handleErrors(error: any, logger: (args: any) => void) {
    logger(error.detail);
    
    if(error.code === ERROR_CODES_EXCEPTIONS.BAD_REQUEST){
        throw new BadRequestException(DEFAULT_MESSAGES.BAD_REQUEST_EXCEPTION(error));
    }

	throw new InternalServerErrorException(DEFAULT_MESSAGES.ERROR_CREATING_PRODUCT);
}