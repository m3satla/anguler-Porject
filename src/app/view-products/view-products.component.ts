import { Component, OnInit } from '@angular/core';
import { Product } from '../product';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { ProductsService } from '../products.service.service';

@Component({
  selector: 'app-view-products',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './view-products.component.html',
  styleUrls: ['./view-products.component.css'],
})
export class ViewProductsComponent implements OnInit {
  searchForm!: FormGroup;
  products: Product[] = [];
  errorMessage = '';

  constructor(
    private formBuilder: FormBuilder,
    private router: Router,
    private productService: ProductsService
  ) {}

  ngOnInit(): void {
    this.searchForm = this.formBuilder.group({
      category: ['', Validators.required],
    });

    const userData = sessionStorage.getItem('currentUser');
    if (!userData) this.router.navigate(['/profile/user']);

    this.loadProducts();
  }

  // טעינת כל המוצרים
  loadProducts(): void {
    this.productService.getProducts().subscribe(
      (data: Product[]) => {
        this.products = data;
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching products:', error);
        this.errorMessage = 'Failed to load products.';
      }
    );
  }

  // הוספת מוצר
  addProduct(): void {
    this.router.navigateByUrl('manageproducts/addProduct');
  }

  // חיפוש לפי קטגוריה
  search(): void {
    const category = this.searchForm.value.category?.trim();

    if (!category) {
      alert('Please enter a category to search.');
      this.loadProducts();
      return;
    }

    this.productService.getProductsByCategory(category).subscribe(
      (data: Product[]) => {
        this.products = data;

        if (this.products.length === 0) {
          alert(`No products found for category: ${category}`);
        }
      },
      (error: HttpErrorResponse) => {
        console.error('Error fetching category products:', error);
        this.errorMessage = 'Failed to load category products.';
      }
    );
  }

  // עריכת מוצר
  goToEdit(id: string): void {
    this.router.navigate(['manageproducts/editProduct', id]);
  }

  // מחיקת מוצר
  // תיקון בפונקציית מחיקה - משתמשים ב־delete ולא deleteProduct
deleteProduct(id: string): void {
  if (!id) {
    alert('Invalid product ID.');
    return;
  }

  console.log('Trying to delete product with ID:', id);

  if (confirm('Are you sure you want to delete this product?')) {
    this.productService.delete(id).subscribe(
      () => {
        // מסנן את המוצר שנמחק מהרשימה המוצגת
        this.products = this.products.filter(p => p._id !== id);
      },
      (error: HttpErrorResponse) => {
        console.error('Error deleting product:', error);
        if (error.status === 404) {
          alert('Product not found.');
        } else {
          alert('Failed to delete the product.');
        }
      }
    );
  }
}

    }

