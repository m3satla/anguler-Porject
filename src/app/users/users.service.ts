import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map, catchError, of } from 'rxjs';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class UsersService {
  private apiUrl = 'http://localhost:5000/users';
  private currentUserSubject: BehaviorSubject<User | null> = new BehaviorSubject<User | null>(null);
  public currentUser$: Observable<User | null> = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {
    const storedUser = sessionStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const restoredUser = this.convertToUser(parsed);
        this.currentUserSubject.next(restoredUser);
      } catch (e) {
        console.error('❌ Error restoring user from sessionStorage:', e);
        this.currentUserSubject.next(null);
      }
    }
  }

  /** התחברות */
  login(email: string, password: string): Observable<User | null> {
    const url = `${this.apiUrl}/login/${encodeURIComponent(email)}/${encodeURIComponent(password)}`;
    return this.http.get<any>(url).pipe(
      map(userData => {
        if (userData) {
          const user = this.convertToUser(userData);
          sessionStorage.setItem('currentUser', JSON.stringify(userData));
          sessionStorage.setItem('loggedIn', 'true');
          this.currentUserSubject.next(user);
          return user;
        }
        return null;
      }),
      catchError(err => {
        console.error('Login failed', err);
        return of(null);
      })
    );
  }

  /** התנתקות */
  logout(): void {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('loggedIn');
    this.currentUserSubject.next(null);
  }

  /** שליפת משתמש לפי ID */
  getUserById(userId: string): Observable<User> {
    return this.http.get<any>(`${this.apiUrl}/${userId}`).pipe(
      map(data => this.convertToUser(data))
    );
  }

  /** שליפת משתמש לפי אימייל */
  getUserByEmail(email: string): Observable<User | null> {
    return this.http.get<any>(`${this.apiUrl}/email/${encodeURIComponent(email)}`).pipe(
      map(data => this.convertToUser(data)),
      catchError(err => {
        console.error('Error fetching user by email', err);
        return of(null);
      })
    );
  }

  /** רישום משתמש */
  register(userData: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  /** שליפת כל המשתמשים */
  initUsers(): Observable<User[]> {
    return this.http.get<any[]>(this.apiUrl).pipe(
      map(data => data.map(user => this.convertToUser(user)))
    );
  }

  /** רענון רשימת משתמשים */
  refresh(): void {
    this.initUsers().subscribe((data) => console.log('Users list refreshed', data));
  }

  /** קביעת משתמש מחובר ידנית */
  setUser(user: User): void {
    this.currentUserSubject.next(user);
  }

  /** קבלת משתמש מחובר כ־Observable */
  getUser(): Observable<User | null> {
    return this.currentUser$;
  }

  /** מחיקת משתמש לפי אימייל */
  deleteUser(email: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/deleteUser/${email}`);
  }

  /** המרת JSON למופע של User */
  private convertToUser(data: any): User {
    return new User(
      data._id,
      data.username,
      data.email,
      data.firstName,
      data.lastName,
      data.role,
      new Date(data.dateOfBirth),
      data.password,
      data.gender,
      data.profilePicture
    );
  }
}
