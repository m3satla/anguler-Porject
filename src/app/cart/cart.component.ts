import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { User } from '../users/user';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
})
export class CartComponent implements OnInit {
  cart: any = null;
  isUserLoggedIn: boolean = false;
  user: User | null = null;

  constructor(
    public cartService: CartService,
    public router: Router
  ) {}

  ngOnInit() {
    this.checkUserLogin();
    this.loadCart();
  }

  checkUserLogin() {
    const userData = JSON.parse(sessionStorage.getItem('currentUser') || '{}');

    this.isUserLoggedIn = !!userData && !!userData._email;
    if (this.isUserLoggedIn) {
      this.user = new User(
        userData._id,
        userData._username,
        userData._email,
        userData._firstName,
        userData._lastName,
        userData._role,
        new Date(userData._dateOfBirth),
        userData._password,
        userData._gender,
        userData._profilePicture
      );
    } else {
      this.user = null;
    }
  }

  loadCart() {
    if (this.user && this.user.getEmail()) {
      this.cartService.getCartFromMongo(this.user.getEmail()).subscribe({
        next: (res: any) => {
          this.cart = res;
        },
        error: () => {
          this.cart = { items: [] };
        }
      });
    }
  }

  removeProduct(productId: string) {
    this.cartService.removeFromCartMongo(productId).subscribe(() => this.loadCart());
  }

  increaseQuantity(productId: string) {
    this.cartService.updateQuantity(productId, +1).subscribe(() => this.loadCart());
  }

  decreaseQuantity(productId: string) {
    this.cartService.updateQuantity(productId, -1).subscribe(() => this.loadCart());
  }

  getTotal(): number {
    if (!this.cart || !this.cart.items) return 0;
    return this.cart.items.reduce((sum: number, item: any) => {
      return sum + item.quantity * (item.productId?.price || 0);
    }, 0);
  }

  checkout() {
    if (this.user && this.user.getEmail()) {
      this.cartService.checkout(this.user.getEmail()).subscribe(() => {
        this.loadCart();
        alert('Payment completed!');
      });
    } else {
      alert('Please log in to proceed with the checkout.');
      this.router.navigate(['/login']);
    }
  }
}
