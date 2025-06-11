import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../product';

@Component({
  selector: 'app-prod-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prod-card.component.html',
  styleUrls: ['./prod-card.component.css']
})
export class ProdCardComponent {
  @Input() showButton: boolean = false;
  @Input() product!: Product;  // לוודא שה-model תואם למבנה של MongoDB
}
