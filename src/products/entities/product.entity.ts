import { ProductImage } from "./index.js";

export class Product {
    id:           string;
    title:        string;
    stock:        number;
    sizes:        string[];
    gender:       string;
    price:        number;
    slug:         string;
    type:         string;
    description?: string;
    images?:      ProductImage[];
}
