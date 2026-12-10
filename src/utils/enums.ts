export enum GENDERS {
    MEN = 'men',
    WOMEN = 'women',
    KID = 'kid',
    UNISEX = 'unisex'
};

export enum VALID_TYPES {
    SHIRTS = 'shirts',
    PANTS = 'pants',
    HOODIES = 'hoodies',
    HATS = 'hats',
    SHOES = 'shoes'
}

export enum VALID_TYPES_SHIRTS {
    XS = 'XS',
    S = 'S',
    M = 'M',
    L = 'L', 
    XL = 'XL', 
    XXL = 'XXL',
    XXXL = 'XXXL'
}

export enum VALID_EXTENCION {
    JPEG = 'jpeg',
    PNG = 'png',
    WEBP = 'webp',
    JPG = 'jpg',
    JIJF = 'jijf',
    GIF = 'gif'
}

export enum ERROR_CODES_EXCEPTIONS {
    BAD_REQUEST  = 23505
}

export enum LOGGER_SERVICES_TYPES {
    FILE = 'FileService',
    SEED = 'SeedService',
    PRODUCT = 'ProductsService',
    AUTH = 'AuthService',
    JWT = 'JwtStategy',
    MESSAGES_GATEWAY = 'MessagesWsGateway',
    MESSAGES_SERVICE = 'MessagesWsService'
}

export enum ROLES_API {
    ADMIN = 'ADMIN',
    NORMAL = 'NORMAL',
    SUPER_USER = 'SUPER-USER'
}

export enum KEY_VALID_GUARDS {
    ROLES = 'roles'
}

export enum KEY_API_TAG {
    PRODUCTS = 'Products',
    AUTH = 'Autenticacion',
    SEED ='Seed DATA',
    FILES = 'Files - Get & Upload (carga)'
}