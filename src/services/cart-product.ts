export interface CartProduct {
  product: {
    _id: string;
    name: string;
    price: number;
    image: string;
  };
  quantity: number;
  totalPrice?: number;
}
