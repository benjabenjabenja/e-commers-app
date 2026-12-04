import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import { ConfigService } from "@nestjs/config";
import { BadRequestException, Injectable, Logger } from "@nestjs/common";
import { User } from "../../generated/prisma/client.js";

import { PrismaService } from "../../prisma/prisma.service.js";

// Interface
import { JwtPayload } from "../interfaces/jwt-payload.interface.js";

// Utils
import { handleErrors } from "../../utils/functions.js";
import { LOGGER_SERVICES_TYPES } from "../../utils/enums.js";
import { DEFAULT_KEY_JWT, DEFAULT_SMILE_FACE } from "../../utils/consts.js";

@Injectable()
export class JwtStategy extends PassportStrategy(Strategy) {

    private _logger = new Logger(LOGGER_SERVICES_TYPES.JWT);

    constructor(
        private readonly _prismaService: PrismaService,
        private readonly _configService: ConfigService
    ){
        super([
            {
                secretOrKey: _configService.get(DEFAULT_KEY_JWT),
                jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken()   
            }
        ] as any)
    }

    async validate({ email }: JwtPayload): Promise<User | undefined> {

        try {

            if(!email) {
                throw handleErrors(
                    new BadRequestException('Error validating email'), 
                    this._logger, LOGGER_SERVICES_TYPES.JWT
                );
            }
            
            const user = await this._prismaService.user.findUniqueOrThrow({
                where: {
                    email
                },
                omit: {
                    password: true
                }
            });

            if(!user) {
                throw handleErrors(
                    new BadRequestException('Error validating user'), 
                    this._logger, 
                    LOGGER_SERVICES_TYPES.JWT
                );
            }

            if(!user.is_active) {
                throw handleErrors(
                    new BadRequestException('User Inactive - check whit admin'), 
                    this._logger, 
                    LOGGER_SERVICES_TYPES.JWT
                );
            }

            return {
                ...user,
                password: DEFAULT_SMILE_FACE
            }
            
        } catch (error) {
            handleErrors(error, this._logger, LOGGER_SERVICES_TYPES.JWT);
        }

        throw new Error("Method not implemented.");
    }

}