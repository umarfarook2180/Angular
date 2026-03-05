import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss'
})
export class ProductDetail {

  @Input() product!: Product;
  @Output() back = new EventEmitter<void>();
  @Output() edit = new EventEmitter<Product>();

  goBack() {
    this.back.emit();
  }

  editProduct() {
    this.edit.emit(this.product);
  }
}
