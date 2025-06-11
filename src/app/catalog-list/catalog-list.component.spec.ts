import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';  // חשוב להוסיף את CommonModule

@Component({
  selector: 'app-catalog-list',
  templateUrl: './catalog-list.component.html',
  styleUrls: ['./catalog-list.component.css'],
  standalone: true,  // חשוב להוסיף את הפלאג הזה אם מדובר בקומפוננטה עצמאית
  imports: [CommonModule],  // אל תשכח להוסיף את CommonModule כאן
})
export class CatalogListComponent {
  @Input() categories: string[] = []; // מקבל רשימת קטגוריות מהקומפוננטה האב
  @Output() setCategory = new EventEmitter<string>(); // פולט את האירוע של בחירת קטגוריה

  /**
   * שולח את הקטגוריה שנבחרה לקומפוננטה האב
   * @param category הקטגוריה שנבחרה
   */
  onCategoryChange(category: string) {
    this.setCategory.emit(category); // פולט את הקטגוריה הנבחרת
  }
}
