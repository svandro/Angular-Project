import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class CartService {

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get('https://restaurant.stepprojects.ge/api/Baskets/GetAll');
  }

  addToCart(productId: number, price: number) {
    return this.http.post('https://restaurant.stepprojects.ge/api/Baskets/AddToBasket', {
      productId: productId,
      price: price,
      quantity: 1,
    });
  }

  deleteProduct(productId: number) {
    return this.http.delete('https://restaurant.stepprojects.ge/api/Baskets/DeleteProduct/' + productId);
  }
}
