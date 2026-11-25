// import interface product
import { Product } from './product';

// struktur tiap item dalam keranjang belanja
export interface CartItem {
    product: Product;
    qty: number;
    subtotal: number;
}