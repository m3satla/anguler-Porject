import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../product';
import { ProductsService } from '../products.service.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  templateUrl: './product-details.component.html',
  styleUrls: ['./product-details.component.css'],
  imports: [CommonModule],
})
export class ProductDetailsComponent implements OnInit {
  product: Product | null = null;
  loading = true;
  errorMessage: string = '';

  constructor(
    private activeRoute: ActivatedRoute,
    private productsService: ProductsService
  ) {}

  ngOnInit(): void {
    const productId = this.activeRoute.snapshot.paramMap.get('id');
    if (!productId) {
      this.errorMessage = 'מזהה מוצר חסר או שגוי';
      this.loading = false;
      return;
    }
    console.log('🔍 Fetching product with ID:', productId);
    this.productsService.getById(productId).subscribe({
      next: (product) => {
        console.log('product received in component:', product);
        if (product) {
          this.product = product;
          this.errorMessage = '';
        } else {
          this.errorMessage = 'המוצר לא נמצא';
          this.product = null;
        }
        this.loading = false;
      },
      error: (err) => {
        console.error('❌ שגיאה בקבלת מוצר:', err);
        this.errorMessage = 'שגיאה בטעינת המוצר';
        this.loading = false;
      }
    });
  }

  back(): void {
    window.history.back();
  }
}
