// Interface object product is exportable to other files
export interface Product {
    id: string;
    name: string;
    url: string;
    description: string;
    category: string;
    brand: string;
    stock: number;
    buyPrice: number;
    sellPrice: number;
}