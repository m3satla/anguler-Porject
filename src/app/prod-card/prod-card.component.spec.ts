import { Component, Input } from '@angular/core';
import { Product } from '../product'; // Assuming this is the correct path
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-prod-card',
  imports: [CommonModule ],  
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.css']  // Corrected styleUrl to styleUrls
})
export class ProdCardComponent {
  @Input() showButton: boolean = false;  // Input for showButton to conditionally display button
  @Input() product!: Product;  // Input for product to receive product object from parent component
}
