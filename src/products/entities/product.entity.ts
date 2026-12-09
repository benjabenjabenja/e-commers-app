import { ApiProperty } from "@nestjs/swagger";
import { ProductImage } from "./index.js";
import { GENDERS, VALID_TYPES, VALID_TYPES_SHIRTS } from "../../utils/enums.js";

export class Product {
    @ApiProperty({
        example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
        description: 'ID producto',
        uniqueItems: true
    })
    id: string;
    @ApiProperty()
    title: string;
    @ApiProperty()
    stock: number;
    @ApiProperty({
        example: [VALID_TYPES_SHIRTS.S, VALID_TYPES_SHIRTS.L, VALID_TYPES_SHIRTS.XS],
        description: 'Tipos de tamanios',
        isArray: true
    })
    sizes: string[];
    @ApiProperty({
        example: `${GENDERS.KID} | ${GENDERS.MEN} | ${GENDERS.UNISEX} | ${GENDERS.WOMEN}`,
        description: 'Genero del producto'
    })
    gender: string;
    @ApiProperty()
    price: number;
    @ApiProperty({
        example: 'shirt_new_overzise',
        description: 'SLUG para SEO',
    })
    slug: string;
    @ApiProperty({
        example: `${VALID_TYPES.HATS} | ${VALID_TYPES.HOODIES} | ${VALID_TYPES.SHIRTS} | ${VALID_TYPES.PANTS} | ${VALID_TYPES.SHOES}`,
        description: 'Tipo de producto'
    })
    type: string;
    @ApiProperty()
    description?: string;
    @ApiProperty({
        example: [{
            id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479', 
            url: 'image-product-1.jgp', 
            productId: 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
        }],
        description: 'Imagen del Producto',
    })
    images?: ProductImage[];
}
