import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductsService } from '../products.service.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../product';

@Component({
  selector: 'app-edit-product',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './edit-product.component.html',
  styleUrls: ['./edit-product.component.css'],
})
export class EditProductComponent implements OnInit {
  editFormGroup!: FormGroup;
  productId!: string;
  product!: Product | null;

  constructor(
    private formBuilder: FormBuilder,
    private productService: ProductsService,
    private router: Router,
    private actRoute: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.productId = this.actRoute.snapshot.params['id']; // אין צורך בהמרה למספר
    console.log(`Product ID from route: ${this.productId}`);
    this.initializeProduct();
  }

  private initializeProduct(): void {
    console.log('Fetching product with ID:', this.productId);

    this.productService.getById(this.productId).subscribe(
      (data: Product | null) => {
        if (data) {
          this.product = data;
          console.log('Fetched product:', this.product);

          this.editFormGroup = this.formBuilder.group({
            productName: [this.product.name, [Validators.required, Validators.minLength(3)]],
            productCatalog: [this.product.catalog, [Validators.required, Validators.minLength(3)]],
            productPrice: [this.product.price, [Validators.required, Validators.min(0)]],
            productImage: [this.product.imgPath, [Validators.required, Validators.pattern(/^https?:\/\//)]],
            productDescription: [this.product.description, [Validators.required, Validators.minLength(3)]], // שים לב לתיקון כאן
            productCategory: [this.product.category, Validators.required],
          });
        } else {
          console.error('Product not found');
          alert('Product not found');
          this.router.navigate(['manageproducts']);
        }
      },
      (error: any) => {
        console.error('Error fetching product:', error);
        if (error.status === 404) {
          alert(`Product with ID ${this.productId} not found`);
        } else {
          alert('An error occurred while fetching the product');
        }
        this.router.navigate(['manageproducts']);
      }
    );
  }

  editProduct(): void {
    console.log('Form status:', this.editFormGroup.status);
    console.log('Form invalid fields:', this.editFormGroup.controls);

    if (this.editFormGroup.invalid) {
      Object.keys(this.editFormGroup.controls).forEach((controlName) => {
        const control = this.editFormGroup.get(controlName);
        if (control?.invalid) {
          console.error(`${controlName} is invalid`);
        }
      });
      alert('Please fill out all fields correctly.');
      return;
    }

    try {
      if (this.product) {
        this.product.name = this.editFormGroup.value.productName;
        this.product.catalog = this.editFormGroup.value.productCatalog;
        this.product.price = this.editFormGroup.value.productPrice;
        this.product.imgPath = this.editFormGroup.value.productImage;
        this.product.description = this.editFormGroup.value.productDescription; // תיקון כאן
        this.product.category = this.editFormGroup.value.productCategory;

        this.productService.update(this.product).subscribe(
          (updatedProduct) => {
            console.log('Product updated:', updatedProduct);
            this.router.navigateByUrl('manageproducts');
          },
          (error) => {
            console.error('Error updating product:', error);
            alert('Error updating product.');
          }
        );
      } else {
        alert('Product not found or has been deleted.');
      }
    } catch (error: any) {
      alert(`Error: ${error.message}`);
    }
  }

  resetForm(): void {
    if (this.product) {
      this.editFormGroup.reset({
        productName: this.product.name,
        productCatalog: this.product.catalog,
        productPrice: this.product.price,
        productImage: this.product.imgPath,
        productDescription: this.product.description, // תיקון כאן
        productCategory: this.product.category,
      });
    }
  }
}
