import { SetMetadata } from '@nestjs/common';
// Interafces
import { VALID_ROLES } from '../interfaces/valid-roles.interfaces.js';
// Utils
import { KEY_VALID_GUARDS } from '../../utils/enums.js';

export const RolesProtected = (...args: VALID_ROLES[]) => (
    SetMetadata(KEY_VALID_GUARDS.ROLES, args)
);