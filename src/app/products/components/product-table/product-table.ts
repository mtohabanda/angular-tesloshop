import { Product } from '@/products/interfaces/product.interface';
import { Component,  input } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from "@angular/common";
import { ProductImagePipe } from '@/products/pipes/product-image.pipe';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'product-table',
  imports: [NgOptimizedImage, ProductImagePipe, RouterLink, CurrencyPipe],
  templateUrl: './product-table.html',
  styleUrl: './product-table.css',
})
export class ProductTable {
  products = input.required<Product[]>();




}
