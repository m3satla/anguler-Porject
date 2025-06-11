import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // הוספת CommonModule
import { ProdCardComponent } from '../prod-card/prod-card.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faFacebook, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
import { Router } from '@angular/router';
import { ProductsService } from '../products.service.service';
import { Product } from '../product';
import { library } from '@fortawesome/fontawesome-svg-core';

library.add(faFacebook, faTwitter);


@Component({
  selector: 'app-home',
  imports: [CommonModule, ProdCardComponent, FontAwesomeModule],  // הוספת CommonModule ל-imports
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  products: Product[] = [];  // המוצרים שמגיעים מהשרת
  filteredProducts: Product[] = [];  // המוצרים לאחר סינון
  facebook = faFacebook;
  twitter = faTwitter;
  instagram = faInstagram;

  constructor(
    private router: Router,
    private productsService: ProductsService  // הוספת מוצר שירות
  ) {}

  ngOnInit(): void {
    // טוען את המוצרים מהשרת
    this.loadProducts();
  }

  // טוען את המוצרים מה-API
  loadProducts(): void {
    this.productsService.getProducts().subscribe(
      (data) => {
        this.products = data;
        this.filteredProducts = this.shuffleArray(data).slice(0, 5); // מערבב ומציג רק 5 מוצרים
        console.log('Products loaded: ', this.products.length);
      },
      (error) => {
        console.error('Error loading products: ', error);  // טיפול בשגיאות
      }
    );
  }

  // פונקציה לסינון מוצרים לפי קטגוריה
  filterProducts(category: string): void {
    if (category === 'All') {
      this.filteredProducts = this.products;  // אם נבחר "הכל", מציג את כל המוצרים
    } else {
      this.filteredProducts = this.products.filter(product => product.category === category);
    }
  }

  goToProduct(product: Product): void {
    console.log("🔍 Navigating to product:", product.id);

    // מעביר לעמוד המוצר על פי ה-ID
    this.router.navigate([`/product/${product.id}`]);
  }

  trackProduct(index: number, product: Product): number {
    return product.id;  // מחזיר את ה-ID של המוצר
  }

  // פונקציה למיקסום (הפיכת המערך) של המוצרים
  shuffleArray<T>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]]; // Swap elements
    }
    return array;
  }
}
