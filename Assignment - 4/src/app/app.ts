import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductList } from './components/product-list/product-list';
import { ProductDetail } from './components/product-detail/product-detail';
import { Product } from './models/product';
import { ProductForm } from './components/product-form/product-form';

@Component({
  selector: 'app-root',
  standalone: true,
  // imports: [ProductList, ProductDetail],
  imports: [CommonModule, ProductList, ProductDetail, ProductForm],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})

export class App {
  editingProduct: Product | null = null;
  selectedProduct: Product | null = null;

  onProductSelected(product: Product) {
    this.selectedProduct = product;
  }

  clearSelection() {
    this.selectedProduct = null;
  }

  showForm = false;

openForm() {
  this.showForm = true;
}

closeForm() {
  this.showForm = false;
  this.editingProduct = null;
}

startEditing(product: Product) {
  this.editingProduct = product;
  this.selectedProduct = null;
  this.showForm = true;
}
}
