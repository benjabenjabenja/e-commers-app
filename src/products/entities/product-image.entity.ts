import { ApiProperty } from "@nestjs/swagger";

export class ProductImage {
    @ApiProperty({
        example: 'f47ac10b-58cc-4372-a567-0e02b2c3d479'
    })
    id: string;
    @ApiProperty()
    url: string;
    @ApiProperty()
    productId: string;
}