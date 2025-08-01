import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { User } from '../app/users/user';  // ודא שהנתיב נכון למחלקת User
import { Cart } from './cart';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = 'http://localhost:5000/carts'; // עדכן לפי כתובת השרת
  private currentUserMail: string | null = null;

  constructor(private http: HttpClient) {}

  /**
   * עדכון המשתמש הנוכחי לפי אובייקט User או כל אובייקט אחר עם שדה email
   */
  updateUserInCart(user: User | any): void {
    const email =
      typeof user?.getEmail === 'function'
        ? user.getEmail()
        : user?.email;

    if (!email) {
      console.warn('⚠ לא נמצא אימייל למשתמש שנשלח ל-CartService');
      return;
    }

    this.currentUserMail = email;
    console.log('✅ CartService: אימייל המשתמש עודכן ל:', this.currentUserMail);
  }

  /**
   * שליפת עגלה לפי כתובת אימייל
   */
  getCartFromMongo(mail: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/cart/${mail}`);
  }

  /**
   * שליפת עגלה לפי המשתמש הנוכחי (אם עודכן)
   */
  getCart(): Observable<any> {
    if (!this.currentUserMail) {
      console.warn('⚠ getCart: Email not set in CartService');
      return of([]); // מחזיר Observable ריק במקום להפיל שגיאה
    }
    return this.getCartFromMongo(this.currentUserMail);
  }

  /**
   * הסרת מוצר מהעגלה לפי מזהה מוצר
   */
  removeFromCartMongo(productId: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/item/${productId}`);
  }

  /**
   * עדכון כמות מוצר בעגלה (change = +1 / -1)
   */
  updateQuantity(productId: string, change: number): Observable<any> {
    return this.http.patch<any>(`${this.apiUrl}/item/${productId}`, { change });
  }

  /**
   * ביצוע תשלום על עגלה לפי כתובת אימייל
   */
  checkout(mail: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/cart/pay/${mail}`, {});
  }

  /**
   * הוספת מוצר לעגלה לפי אימייל
   */
  addToCart(mail: string, productId: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/cart/add`, { email: mail, productId });
  }

  /**
   * (אופציונלי) החזרת האימייל של המשתמש הנוכחי
   */
  getCurrentUserEmail(): string | null {
    return this.currentUserMail;
  }
  getOrderHistory(email: string): Observable<Cart[]> {
return this.http.get<Cart[]>(`http://localhost:5000/carts/orders/${email}`);
}
getOrders(email: string): Observable<Cart[]> {
return this.http.get<Cart[]>(`http://localhost:5000/carts/orders/${email}`);
}

}
