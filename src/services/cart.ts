import { CartProduct } from './cart-product';

export class Cart {
  public user: any = null; // יתעדכן לאחר התחברות
  public products: CartProduct[] = [];
  public isPaid: boolean = false;

  constructor() {}

  get totalAmount(): number {
    return this.products.reduce((sum: number, item: CartProduct) => sum + item.totalPrice, 0);
  }

  clearCart() {
    this.products = [];
    this.isPaid = false;
  }
}
