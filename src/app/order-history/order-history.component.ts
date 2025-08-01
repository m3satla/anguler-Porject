import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { Cart } from '../../services/cart';
import { CartProduct } from '../../services/cart-product';
import { Product } from '../product';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './order-history.component.html',
  styleUrls: ['./order-history.component.css']
})
export class OrderHistoryComponent implements OnInit {
  email: string | null = null;
  orders: Cart[] = [];
  loading = false;
  error = '';

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.email = this.cartService.getCurrentUserEmail() || this.getEmailFromSession();
    if (!this.email) {
      this.error = 'אימייל המשתמש לא זמין. אנא התחבר מחדש.';
      return;
    }

    this.fetchOrders();
  }

  getEmailFromSession(): string | null {
    const userStr = sessionStorage.getItem('currentUser');
    if (!userStr) return null;
    try {
      const userObj = JSON.parse(userStr);
      return userObj._email || null;
    } catch {
      return null;
    }
  }

  fetchOrders() {
    if (!this.email) return;
    this.loading = true;

    this.cartService.getOrders(this.email).subscribe({
      next: (data: any[]) => {
        this.orders = data.map(order => {
          const cart = new Cart();
          cart._id = order._id;
          cart.paid = order.paid;
          cart.createdAt = order.createdAt;

          cart.products = order.items.map((item: any) => {
            const product: Product = {
              _id: item.productId._id,
              name: item.productId.name,
              price: item.productId.price,
              category: item.productId.category,
              imgPath: item.productId.imgPath,
              catalog: '',
              description: '',
              id: undefined,
              desc: undefined,
              type: undefined,
              isValid: function (): boolean {
                throw new Error('Function not implemented.');
              }
            };
            return new CartProduct(product, item.quantity);
          });

          return cart;
        });
        this.loading = false;
      },
      error: (err) => {
        this.error = 'לא ניתן לטעון את ההזמנות.';
        console.error('Error loading orders:', err);
        this.loading = false;
      }
    });
  }

  calculateOrderTotal(items: CartProduct[]): number {
    return items.reduce((sum, item) => sum + item.getTotalPrice(), 0);
  }
}
