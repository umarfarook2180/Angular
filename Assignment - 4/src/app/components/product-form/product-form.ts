import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product';
import { OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss'
})

export class ProductForm implements OnChanges {
  private readonly fb = inject(FormBuilder);
  private readonly productService = inject(ProductService);

  @Input() productToEdit: Product | null = null;
  @Output() formClosed = new EventEmitter<void>();

  // Template-driven model
  templateProduct: Partial<Product> = {
    name: '',
    price: 0,
    onSale: false
  };

  // Reactive Form
  productForm = this.fb.group({
    category: ['', Validators.required],
    description: [''],
    inStock: [true],
  });

  submit() {
  if (!this.templateProduct.name || this.templateProduct.price! <= 0) {
    return;
  }

  if (this.productForm.invalid) {
    return;
  }

  const productData: Product = {
    id: this.productToEdit ? this.productToEdit.id : 0,
    name: this.templateProduct.name!,
    price: this.templateProduct.price!,
    onSale: this.templateProduct.onSale!,
    category: this.productForm.value.category!,
    description: this.productForm.value.description!,
    inStock: this.productForm.value.inStock!
  };

  if (this.productToEdit) {
    this.productService.updateProduct(productData);
  } else {
    this.productService.addProduct(productData);
  }

  this.formClosed.emit();
}

  close() {
    this.formClosed.emit();
  }

  ngOnChanges(changes: SimpleChanges) {
  if (changes['productToEdit'] && this.productToEdit) {

    // Template-driven fields
    this.templateProduct.name = this.productToEdit.name;
    this.templateProduct.price = this.productToEdit.price;
    this.templateProduct.onSale = this.productToEdit.onSale;

    // Reactive form fields
    this.productForm.patchValue({
      category: this.productToEdit.category,
      description: this.productToEdit.description,
      inStock: this.productToEdit.inStock
    });
  }
}
}
