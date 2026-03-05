import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product';
import { Product } from '../../models/product';
import { OnSaleHighlight } from '../../directives/on-sale-highlight';
import { FormsModule } from '@angular/forms';
import { Output, EventEmitter } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-product-list',
  standalone: true,
  // imports: [CommonModule, FormsModule, OnSaleHighlight],
  imports: [
  CommonModule,
  FormsModule,
  OnSaleHighlight,
  MatCardModule,
  MatInputModule,
  MatCheckboxModule,
  MatFormFieldModule
],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss'
})

export class ProductList {

  products: Product[] = [];

  constructor(private productService: ProductService) {
    this.products = this.productService.getProducts();
  }

  searchTerm: string = '';
  filterInStock: boolean = false;
  filterOnSale: boolean = false;

  get filteredProducts(): Product[] {
    return this.products.filter(product => {

      const matchesSearch =
        product.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(this.searchTerm.toLowerCase());

      const matchesStock =
        !this.filterInStock || product.inStock;

      const matchesSale =
        !this.filterOnSale || product.onSale;

      return matchesSearch && matchesStock && matchesSale;
    });
  }

  @Output() productSelected = new EventEmitter<Product>();

  selectProduct(product: Product) {
    this.productSelected.emit(product);
  }
}