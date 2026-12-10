import { VALID_ROLES } from "../auth/interfaces/valid-roles.interfaces.js";
import { Product } from "../products/entities/product.entity.js";
import { 
    GENDERS, 
    VALID_TYPES, 
    VALID_TYPES_SHIRTS 
} from "./enums.js";

export const DEFAULT_PORT: number = 3001;
export const DEAFULT_PREFIX_API: string = 'api';

export const DEFAULT_TAKE: number = 10;

export const DEFAULT_ENCRYPT_SALT_OR_ROUND = 10;
export const DEFAULT_SMILE_FACE = ":D"

export const FD_KEY_FILE: string = 'file';
export const DEFAULT_STATIC_FOLDER = 'static';
export const DEFAULT_PRODUCTS_FOLDER = 'products';
export const DEFAULT_PUBLIC_FOLDER = 'public';

export const DEFAULT_STRATEGY_JWT = 'jwt';
export const DEFAULT_KEY_JWT = 'JWT_SECRET';

export const DEFAULT_NAMESPACE_SOCKET = '/messages';
export const EVENT_EMITTED = {
    UPDATED_CLIENTS: 'clients-updates',
    MESSAGE_SERVER: 'server-message'
}
export const EVENT_LISTEN = {
    MESSAGE_CLIENT: 'client-message'
}
export const NO_MESSAGE_RESIVED = 'No message resived'

export const DEFAULT_SIGN_OPTION = {
    expiresIn: '2h'
}

// minimo valor aceptado
export const MIN_NUMBER: number = 1;
export const VALIDATORS_PASSORD = {
    MIN_LENGTH: 6,
    MAX_LENGTH: 20,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@#$%^&*()_+\-=[\]{};':"\\|,.<>/?!`~]).{8,}$/,
    MESSAGE_PATTERN: 'The password must contain Uppercase and Lowercase letter, a number and special character [no included: !,#, blank space, accent]'
}

export const VALID_GENDERS_ACCEPTED: string[] = [
    GENDERS.MEN,
    GENDERS.KID,
    GENDERS.UNISEX,
    GENDERS.WOMEN
];
export const VALID_TYPES_ACCEPTED: string[] = [
    VALID_TYPES.HATS,
    VALID_TYPES.HOODIES,
    VALID_TYPES.PANTS,
    VALID_TYPES.SHIRTS,
    VALID_TYPES.SHOES
];
export const VALID_TYPES_ACCEPTES_SHIRTS: string[] = [
    VALID_TYPES_SHIRTS.L,
    VALID_TYPES_SHIRTS.M,
    VALID_TYPES_SHIRTS.S,
    VALID_TYPES_SHIRTS.XL,
    VALID_TYPES_SHIRTS.XS,
    VALID_TYPES_SHIRTS.XXL,
    VALID_TYPES_SHIRTS.XXXL
];

// Default messages
export const DEFAULT_MESSAGES = {
    NOT_FOUND_PRODUCT_ID: (id: string) => `Product id: ${id} not found`,
    NOT_FOUND_PRODUCT_TERM: (term: string) => `Product ${term} not found`,
    NOT_VALID_ID: (id: string) => `Id given do not exist in data base - ID: ${id}`,
    ERROR_UNEXPECTED: 'Unexpected Error - check logs',
    BAD_REQUEST_EXCEPTION: (error: any) => `Bad request exception - detail: ${error.detail}`,
    USER_UNAUTHORIZE: 'Email or Password incorrect',
    INTERNAL_SERVER_ERROR: 'Internal server error - check logs',
    FORBIDEN_EXCEPTION_MESSAGE: (userName: string, roles: VALID_ROLES) => (
        `Invalid role for User ${userName} - accepted roles ${roles}`
    ),
    USER_INACTIVE: 'Current user is inactive'
}

export const DEFAULT_OMIT_QUERY = {
    images: {
        omit: {
            prodcutId: true,
            id: true
        }
    }
}

export const DEFAULT_OMIT_USER = {
    omit: {
        password: true
    }
}

export const API_RESPONSES = {
    201: {
        status: 201,
        description: 'Product created successfully',
        type: Product
    },
    400: {
        status: 400,
        description: 'Bad request'
    },
    403: {
        status: 403,
        description: 'Forbidden - token related'
    },
    500: {
        status: 500,
        description: 'Internal server error'
    }
}