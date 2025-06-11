import { catchError, map, Observable, of } from "rxjs";
import { Product } from "./product";
import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";

@Injectable({
  providedIn: 'root',
})
export class ProductsService {
  private apiUrl = 'http://localhost:5001/Products'; // התאמה לשם עם אות גדולה

  constructor(private http: HttpClient) {}

  // 1. שליפת כל המוצרים
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}`);
  }

  // 2. שליפת מוצר לפי מזהה
  getById(id: string): Observable<Product | null> {
    return this.http.get<Product>(`${this.apiUrl}/product/${id}`).pipe(
      map(product => product ?? null)
    );
  }

  getPopular(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/showPopular`);
  }







  // 3. שליפת מוצרים לפי קטגוריה
  getProductsByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/${category}`);
  }

  // 4. מוצרים פופולריים
  getPopularProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/showPopular`);
  }

  // 5. הוספת מוצר
  add(product: Product): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/addProduct`, product);
  }

  // 6. עדכון מוצר
  update(product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/updateProduct/${product._id}`, product);
  }

  // 7. מחיקת מוצר
  delete(productId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteProduct/${productId}`);
  }
}
