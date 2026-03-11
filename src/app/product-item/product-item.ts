import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Product } from '../product';

@Component({
  selector: 'app-product-item',
  standalone: true,
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItemComponent {

@Input() product!: Product;

@Output() add = new EventEmitter<Product>();

addToCart(){
  this.add.emit(this.product);
}

}