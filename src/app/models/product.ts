// Interface object product is exportable to other files
export interface Product {
    // di sistemkita database menyimpan ID produk sebagai integer, tetapi API akan mengembalikannya dalam format ID asli SIMOBILE. db simpant (int) php konversi api jadi P001 (string)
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