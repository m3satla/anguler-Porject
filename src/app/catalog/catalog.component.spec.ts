import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProdCardComponent } from '../prod-card/prod-card.component';
import { Router } from '@angular/router';  // הוספת Router
import { Product } from '../product';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
  imports: [CommonModule, ProdCardComponent],  // הוספת קומפוננטות דרושות
})
export class CatalogComponent {
addToCart(_t10: Product) {
throw new Error('Method not implemented.');
}
  products: Product[] = Products;
  filteredProducts: Product[] = [...Products];  // Initially show all products
  selectedCategory: string = 'All';  // Default category is 'All'

  categories: string[] = ['Action', 'Adventure', 'Shooter', 'Fighting', 'Open World', 'RPG', 'Souls Genre'];  // Define the categories

  constructor(private router: Router) {}  // הוספת constructor עם Router

  setCategory(category: string) {
    this.selectedCategory = category;
    if (category === 'All') {
      this.filteredProducts = [...this.products];  // Show all products
    } else {
      this.filteredProducts = this.products.filter(product => product.category === category);  // Filter by category
    }
  }

  trackByProductId(index: number, product: Product): number {
    return product.id;
  }

  goToProduct(product: Product) {
    // Navigating to product details page using product id
    this.router.navigate(['/product', product.id]);  // פה נעשה ניווט לפי ID המוצר
  }
}
