import { Injectable } from '@angular/core';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private products: Product[] = [
    {
      id: 1,
      name: 'Wireless Headphones',
      price: 1999,
      category: 'Electronics',
      onSale: true,
      description: 'High-quality wireless headphones with noise cancellation.',
      inStock: true
    },
    {
      id: 2,
      name: 'Running Shoes',
      price: 2499,
      category: 'Footwear',
      onSale: false,
      description: 'Comfortable and durable running shoes.',
      inStock: true
    },
    {
      id: 3,
      name: 'Smart Watch',
      price: 4999,
      category: 'Electronics',
      onSale: true,
      description: 'Track fitness, notifications, and health metrics.',
      inStock: false
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  addProduct(product: Product) {
  product.id = this.nextId++;
  this.products.push(product);
}

  updateProduct(updated: Product) {
    const index = this.products.findIndex(p => p.id === updated.id);
    if (index !== -1) {
      this.products[index] = updated;
    }
  }

  private nextId = 4;
}