import { Component, OnInit } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar implements OnInit {
  isMenuCollapsed = true;
  cartQuantity = 0;

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router,
  ) {}

  get isLoggedIn() {
    return this.authService.isLoggedIn();
  }

  toggleMenu() {
    this.isMenuCollapsed = !this.isMenuCollapsed;
  }

  ngOnInit() {
    this.loadCartQuantity();
  }

  loadCartQuantity() {
    this.cartService.getAll().subscribe({
      next: (items: any) => {
        const itemArray = Array.isArray(items) ? items : [];
        const total = itemArray.reduce((sum: number, item: any) => sum + (item.quantity || 0), 0);
        this.cartQuantity = total;
      },
      error: () => (this.cartQuantity = 0),
    });
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/home']);
  }
}
