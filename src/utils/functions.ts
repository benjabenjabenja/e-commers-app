import { 
    BadRequestException, 
    InternalServerErrorException 
} from "@nestjs/common";
// enum
import { ERROR_CODES_EXCEPTIONS } from "./enums.js";

export function handleErrors(error: any, logger: (args: any) => void) {
    logger(error.detail);
    
    if(error.code === ERROR_CODES_EXCEPTIONS.BAD_REQUEST){
        throw new BadRequestException(`Bad request exception - detail: ${error.detail}`);
    }

	throw new InternalServerErrorException('Error creating a new product - check logs');
}