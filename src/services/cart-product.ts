import { Product } from "../app/product";

/**
 * CartProduct מייצג פריט בעגלה, כולל המוצר והכמות.
 * תומך גם במצב בו מגיע רק productId וגם במצב בו מתקבל מוצר מלא.
 */
export class CartProduct {
  productId: string;
  quantity: number;
  product?: Product;

  constructor(productData: string | Product, quantity: number = 1) {
    if (typeof productData === 'string') {
      this.productId = productData;
      this.product = undefined;
    } else {
      this.productId = productData._id ?? '';  // שימוש בברירת מחדל אם _id לא קיים
      this.product = productData;
    }
    this.quantity = quantity;
  }

  getTotalPrice(): number {
    return (this.product?.price || 0) * this.quantity;
  }
}
