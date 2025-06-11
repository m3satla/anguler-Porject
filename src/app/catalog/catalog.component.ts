import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductsService } from '../products.service.service';
import { Product } from '../product'; 
import { ProdCardComponent } from '../prod-card/prod-card.component';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.css'],
  standalone: true,
  imports: [CommonModule, ProdCardComponent],
})
export class CatalogComponent implements OnInit {
  products: Product[] = [];
  filteredProducts: Product[] = [];
  selectedCategory: string = 'All';
  categories: string[] = ['All'];

  constructor(
    private router: Router,
    private productService: ProductsService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.loadCategories();
  }

  loadProducts(): void {
    this.productService.getProducts()
    .subscribe(
      (data) => {
        this.products = data;
        this.filteredProducts = data;
      },
      (error) => {
        console.error('❌ Error fetching products:', error);
      }
    );
  }

  loadCategories(): void {
    this.productService.getProducts().subscribe((data) => {
      const categories = new Set<string>();
      data.forEach((product) => categories.add(product.category));
      this.categories = ['All', ...Array.from(categories)];
      console.log("✅ Loaded categories:", this.categories);
    });
  }

  setCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts = category === 'All' 
      ? [...this.products] 
      : this.products.filter(product => product.category === category);
    
    console.log("✅ Filtered products:", this.filteredProducts);
  }

  trackByProductId(index: number, product: Product): string {
    return product._id ?? '';
  }

  goToProduct(product: Product): void {
    const id = product._id ?? '';
    if (!id) {
      console.error("❌ Error: Product ID is undefined!");
      return;
    }

    console.log("🔍 Navigating to product:", id);
    this.router.navigate(['/product', id]);
  }

  addToCart(product: Product): void {
    if (!product._id) {
      console.error("❌ Cannot add to cart: Product ID missing");
      return;
    }

    const user = JSON.parse(sessionStorage.getItem('currentUser') || '{}');
    if (!user || !user.mail) {
      alert('You must be logged in to add items to the cart.');
      this.router.navigate(['/login']);
      return;
    }

    this.cartService.addToCart(user.mail, product._id).subscribe({
      next: () => {
        console.log('🛒 Product added to cart:', product);
      },
      error: (err) => {
        console.error('❌ Error adding product to cart:', err);
      }
    });
  }
}
