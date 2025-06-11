import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductsService } from '../products.service.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../product';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './add-product.component.html',
  styleUrls: ['./add-product.component.css'],
})
export class AddProductComponent {
  addProductForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private productService: ProductsService,
    private router: Router
  ) {
    this.addProductForm = this.formBuilder.group({
      productName: ['', Validators.required],
      productPrice: ['', [Validators.required, Validators.min(0)]],
      productImage: ['', [Validators.required, Validators.pattern(/^https?:\/\//)]],
      productDescription: ['', Validators.required],
      productCategory: ['', Validators.required],
      productCatalog: ['', Validators.required],
    });
  }

  add(): void {
    if (this.addProductForm.invalid) {
      alert('Please fill all fields correctly.');
      return;
    }

    const formValue = this.addProductForm.value;

    const newProduct: Product = {
      // בהנחה ששרת מוסיף _id, נשאיר אותו ריק או לא נכלול בכלל
      name: formValue.productName.trim(),
      price: Number(formValue.productPrice),
      imgPath: formValue.productImage.trim(),
      description: formValue.productDescription.trim(),
      category: formValue.productCategory.trim(),
      catalog: formValue.productCatalog.trim(),
      id: undefined,
      desc: undefined,
      type: undefined,
      isValid: function (): boolean {
        throw new Error('Function not implemented.');
      }
    };

    // בודק אם המוצר כבר קיים
    this.productService.getProducts().subscribe((products) => {
      const exists = products.some(
        (p) => p.name.toLowerCase() === newProduct.name.toLowerCase() && p.category.toLowerCase() === newProduct.category.toLowerCase()
      );

      if (exists) {
        alert('This product already exists.');
        return;
      }

      // שולח את המוצר החדש לשרת
      this.productService.add(newProduct).subscribe({
        next: () => {
          alert('Product added successfully!');
this.router.navigate(['/manageproducts/viewProducts']);
        },
        error: (err) => {
          console.error('Error adding product:', err);
          alert('Failed to add product.');
        },
      });
    });
  }
}
