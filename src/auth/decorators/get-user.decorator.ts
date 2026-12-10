import { 
    createParamDecorator, 
    ExecutionContext, 
    InternalServerErrorException 
} from "@nestjs/common";

//  Utils
import { DEFAULT_MESSAGES } from "../../utils/consts.js";

const myDecorator = (data: string, ctx: ExecutionContext) => {

    const { user } = ctx.switchToHttp().getRequest();

    console.log({ user })

    if(!user) {
        throw new InternalServerErrorException(DEFAULT_MESSAGES.INTERNAL_SERVER_ERROR)
    }

    const res = !!data ? user[data] : user;

    return {
        data: res
    }
}

export const GetUserDecorator = createParamDecorator(myDecorator);