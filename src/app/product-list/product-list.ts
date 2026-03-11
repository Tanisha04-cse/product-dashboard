import { Component } from '@angular/core';
import { Product } from '../product';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProductItemComponent } from '../product-item/product-item';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, FormsModule,ProductItemComponent],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css'
})
export class ProductListComponent {

products: Product[] = [
  { id: 1, name: "Phone", price: 200, category: "electronics", rating: 4.5 },
  { id: 2, name: "Shoes", price: 80, category: "fashion", rating: 4.1 },
  { id: 3, name: "Laptop", price: 1000, category: "electronics", rating: 4.8 },
  { id: 4, name: "T-shirt", price: 25, category: "fashion", rating: 3.9 },
  { id: 5, name: "Headphones", price: 150, category: "electronics", rating: 4.3 },
  { id: 3, name: "Laptop", price: 1000, category: "electronics", rating: 4.8 },
  { id: 2, name: "Shoes", price: 80, category: "fashion", rating: 4.1 }
];

cart: Product[] = [];
searchText = '';
selectedCategory = 'all';

ngOnInit(){
  this.products = this.removeDuplicates(this.products);
}

//to remove duplicates based on id
removeDuplicates(products: Product[]): Product[] {
  const map = new Map();
  products.forEach(p => map.set(p.id, p));
  return Array.from(map.values());
}

//to get product names
getProductNames(){
  return this.products.map(p => p.name);
}

//to get expensive products
expensiveProducts(){
  return this.products.filter(p => p.price > 100);
}

findProduct(){
  return this.products.find(p => p.id === 3);
}

totalPrice(){
  return this.products.reduce((sum,p)=> sum + p.price,0);
}

highestRated(){
  return this.products.reduce((prev,curr)=> prev.rating > curr.rating ? prev : curr);
}

groupByCategory(){
  return this.products.reduce((group:any, product)=>{
    if(!group[product.category]){
      group[product.category] = [];
    }
    group[product.category].push(product);
    return group;
  },{});
}

countPerCategory(){
  const count:any = {};
  this.products.forEach(p=>{
    count[p.category] = (count[p.category] || 0) + 1;
  });
  return count;
}

sortByPrice(){
  return [...this.products].sort((a,b)=> b.price - a.price);
}

addToCart(product: Product){
  this.cart.push(product);
}

cartTotal(){
  return this.cart.reduce((sum,p)=> sum + p.price,0);
}

filteredProducts(){
  return this.products.filter(p =>
    p.name.toLowerCase().includes(this.searchText.toLowerCase()) &&
    (this.selectedCategory === 'all' || p.category === this.selectedCategory)
  );
}

}