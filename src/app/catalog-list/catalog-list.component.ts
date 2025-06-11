import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-catalog-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './catalog-list.component.html',
  styleUrls: ['./catalog-list.component.css'],
})
export class CatalogListComponent {
  @Input() categories: string[] = [];
  @Output() setCategory = new EventEmitter<string>();

  onCategoryChange(category: string): void {
    this.setCategory.emit(category);
  }
}
