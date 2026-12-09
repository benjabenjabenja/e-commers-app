import { 
	CanActivate, 
	ExecutionContext, 
	ForbiddenException, 
	Injectable, 
	InternalServerErrorException 
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
// Interface
import { VALID_ROLES } from '../../interfaces/index.js';
// Utils
import { DEFAULT_MESSAGES } from '../../../utils/consts.js';
import { KEY_VALID_GUARDS } from '../../../utils/enums.js';

@Injectable()
export class RolesGuard implements CanActivate {

	constructor(
		private readonly _reflector: Reflector
	){}

	canActivate(
		context: ExecutionContext,
	): boolean | Promise<boolean> | Observable<boolean> {
		const isValid: boolean = true;

		const validRoles: VALID_ROLES = this._reflector.get(KEY_VALID_GUARDS.ROLES, context.getHandler());

		if(!validRoles) return isValid;

		if(validRoles.length === 0) {
			return isValid;
		}

		const { user } = context.switchToHttp().getRequest();

		if(!user) {
			throw new InternalServerErrorException(
				DEFAULT_MESSAGES.INTERNAL_SERVER_ERROR
			);
		}

		const { roles, full_name } = user;

		for (const role of roles) {
			if(validRoles.includes(role)) {
				return isValid;
			}
		}

		throw new ForbiddenException(
			DEFAULT_MESSAGES.FORBIDEN_EXCEPTION_MESSAGE(full_name, validRoles)
		);
	}
}
