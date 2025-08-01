import { Product } from '../app/product';
import { CartProduct } from './cart-product';

export class Cart {
  public _id?: string;
  public user: { email?: string; [key: string]: any } | null = null;
  public products: CartProduct[] = [];
  public isPaid: boolean = false;
  public createdAt?: string | number | Date;
  public paid: boolean = false;
  public items?: any;

  constructor() {}

  // מחשב את הסכום הכולל לפי הכמות והמחיר של כל מוצר
  get totalAmount(): number {
    return this.products.reduce((sum, item) => {
      // אם קיימת פונקציה getTotalPrice מחשבים דרכה, אחרת ידנית
      if (typeof item.getTotalPrice === 'function') {
        return sum + item.getTotalPrice();
      }
      return sum + (item.quantity || 0) * (item.product?.price || 0);
    }, 0);
  }

  clearCart() {
    this.products = [];
    this.isPaid = false;
  }
}

export class CartItem {
  product: Product;
  quantity: number;

  constructor(product: Product, quantity: number = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  // מחושב לפי הכמות והמחיר
  get totalPrice(): number {
    return this.product.price * this.quantity;
  }
}
