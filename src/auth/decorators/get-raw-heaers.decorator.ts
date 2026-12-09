import { 
    createParamDecorator, 
    ExecutionContext, 
    InternalServerErrorException
} from "@nestjs/common"

// Utils
import { DEFAULT_MESSAGES } from "../../utils/consts.js";

const myDecorator = (data: string, ctx: ExecutionContext) => {

    const { rawHeaders } = ctx.switchToHttp().getRequest();

    if(!rawHeaders) {
        throw new InternalServerErrorException(
            DEFAULT_MESSAGES. INTERNAL_SERVER_ERROR
        );
    }
    
    return rawHeaders;
}

export const RawHeadersDecorator = createParamDecorator(myDecorator);