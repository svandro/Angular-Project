import { CartService } from './../../services/cart.service';
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './cart.html',
  styleUrls: ['./cart.css'],
})
export class Cart implements OnInit {
  cartItems: any[] = [];
  grandTotal: number = 0;

  constructor(
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getAll().subscribe({
      next: (items: any) => {
        const itemArray = Array.isArray(items) ? items : [];
        this.cartItems = this.groupItems(itemArray);
        this.calculateTotal();
        this.cdr.detectChanges();
      },
    });
  }

  groupItems(items: any[]) {
    const grouped = new Map();

    items.forEach((item) => {
      const prod = item.product;
      if (!prod?.id) return;

      if (!grouped.has(prod.id)) {
        grouped.set(prod.id, { product: prod, quantity: 0 });
      }
      grouped.get(prod.id).quantity += item.quantity;
    });

    return Array.from(grouped.values());
  }

  calculateTotal() {
    this.grandTotal = this.cartItems.reduce((sum, item) => {
      return sum + item.product.price * item.quantity;
    }, 0);
  }

  increaseQuantity(item: any) {
    this.cartService.addToCart(item.product.id, item.product.price).subscribe({
      next: () => this.loadCart(),
    });
  }

  decreaseQuantity(item: any) {
    this.cartService.deleteProduct(item.product.id).subscribe({
      next: () => this.loadCart(),
    });
  }


  private playsound(soundPath: string): void {
    const audio = new Audio();
    audio.src = soundPath;
    audio.load();
    audio.play();
  }

  removeAll(item: any) {
    this.deleteAllForProduct(item.product.id, item.quantity);


    this.playsound('assets/sounds/success.mp3');
    Swal.fire({
      icon: 'success',
      title: 'წარმატება',
      timer: 750,
      text: 'პროდუქტი კალათიდან წაიშალა!',
      showConfirmButton: false,
    });
  }

  deleteAllForProduct(productId: number, quantity: number) {
    const deleteNext = (remaining: number) => {
      if (remaining <= 0) {
        this.loadCart();
        return;
      }

      this.cartService.deleteProduct(productId).subscribe({
        next: () => {
          deleteNext(remaining - 1);
        },
        error: (err) => {
          console.error('Error deleting item:', err);
          this.loadCart();

          this.playsound('assets/sounds/error.mp3');

        },
      });
    };
    deleteNext(quantity);
  }
}
