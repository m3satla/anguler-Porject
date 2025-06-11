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
    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');

    this.isUserLoggedIn = !!user;
    this.user = new User(
      user._id,
      user._username,
      user._email,
      user._firstName,
      user._lastName,
      user._role,
      new Date(user._dateOfBirth),
      user._password,
      user._gender,
      user._profilePicture
    );

  }

  loadCart() {
    const user = this.user;
    if (user && user.getEmail()) {
      this.cartService.getCartFromMongo(user.getEmail()).subscribe({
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
      // item.productId הוא ObjectId, צריך לוודא שיש מחיר - אם אתה עושה populate, תוכל לקבל item.productId.price
      return sum + item.quantity * (item.productId?.price || 0);
    }, 0);
  }

  checkout() {
    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (user && user.mail) {
      this.cartService.checkout(user.mail).subscribe(() => {
        this.loadCart();
        alert('Payment completed!');
      });
    } else {
      alert('Please log in to proceed with the checkout.');
      this.router.navigate(['/login']);
    }
  }
}
