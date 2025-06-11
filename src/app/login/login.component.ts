import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UsersService } from '../users/users.service';
import { StrongPasswordRegx } from '../constances';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { User } from '../users/user';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;

  constructor(
    private usersService: UsersService,
    private formBuilder: FormBuilder,
    private router: Router,
    private cartService: CartService
  ) {}

  ngOnInit() {
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.pattern(StrongPasswordRegx)]],
    });

    if (this.isUserLoggedIn() && this.router.url !== '/profile') {
      this.router.navigate(['/profile']);
    }
  }

  private isUserLoggedIn(): boolean {
    return !!sessionStorage.getItem('currentUser');
  }

  onSignUp() {
    this.router.navigate(['/profile/register']);
  }

  onLogin() {
    if (this.loginForm.invalid) {
      alert('❌ יש למלא את כל השדות נכון.');
      return;
    }

    const { email, password } = this.loginForm.value;

    this.usersService.login(email, password).subscribe(
      (user: User | null) => {
        if (!user) {
          alert('❌ אימייל או סיסמה שגויים');
          return;
        }

        sessionStorage.setItem('currentUser', JSON.stringify(user));
        this.cartService.updateUserInCart(user.getEmail());
        this.reloadCart();

        // טעינת עגלה ובדיקה בטוחה של מבנה
        this.cartService.getCart().subscribe(cart => {
          const hasItems = Array.isArray(cart?.items) && cart.items.length > 0;
          const isPaid = cart?.isPaid ?? true;

          const targetRoute = (hasItems && !isPaid)
            ? '/cart'
            : '/profile/userdetails';

          this.router.navigateByUrl(targetRoute).then(success => {
            if (!success) {
              console.error('❌ שגיאה בניווט ל-' + targetRoute);
            }
          });
        });
      },
      (error) => {
        console.error('❌ Login failed:', error);
        alert('❌ אירעה שגיאה בעת ניסיון ההתחברות');
      }
    );
  }

  private reloadCart() {
    const userStr = sessionStorage.getItem('currentUser');
    if (!userStr) return;

    const parsedUser = JSON.parse(userStr);
    const user = new User(
      parsedUser._id,
      parsedUser._username,
      parsedUser._email,
      parsedUser._firstName,
      parsedUser._lastName,
      parsedUser._role,
      new Date(parsedUser._dateOfBirth),
      parsedUser._password,
      parsedUser._gender,
      parsedUser._profilePicture
    );

    const email = user.getEmail();
    if (!email) {
      console.error('❌ אימייל המשתמש לא מוגדר');
      return;
    }

    this.cartService.updateUserInCart(email);
  }
}
