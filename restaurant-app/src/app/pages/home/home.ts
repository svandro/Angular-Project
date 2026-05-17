import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { CartService } from '../../services/cart.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  currentCategoryId: any = null;

  spicyLevel: number = 0;
  noNuts: boolean = false;
  vegan: boolean = false;
  nonSpicy: boolean = false;

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadCategories();
    this.loadProducts();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe({
      next: (data: any[]) => {
        this.categories = data || [];
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading categories:', err);
      }
    });
  }

  loadProducts() {
    this.productService.getAll().subscribe({
      next: (data: any) => {
        let allProducts = (data as any[]) || [];

        if (this.currentCategoryId !== null) {
          allProducts = allProducts.filter((p) => p.categoryId === this.currentCategoryId);
        }

        this.products = this.applyFilters(allProducts);
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading products:', err);
      }
    });
  }

  applyFilters(products: any[]) {
    if (!products) return [];

    return products.filter((p) => {
      const pSpiciness = p.spiciness !== undefined && p.spiciness !== null ? Number(p.spiciness) : 0;

      if (this.spicyLevel > 0 && pSpiciness !== this.spicyLevel) {
        return false;
      }
      if (this.nonSpicy && pSpiciness !== 0) {
        return false;
      }
      if (this.noNuts && p.nuts === true) {
        return false;
      }
      if (this.vegan && p.vegeterian !== true) {
        return false;
      }

      return true;
    });
  }

  selectCategory(catId: any) {
    this.currentCategoryId = catId;
    this.loadProducts();
  }

  private playAudio(soundPath: string): void {
    const audio = new Audio();
    audio.src = soundPath;
    audio.load();
    audio.play()
  }

  addToCart(product: any) {
    this.cartService.addToCart(product.id, product.price).subscribe({
      next: () => {

        this.playAudio('assets/sounds/success.mp3');
        Swal.fire({
          text: 'პროდუქტი დაემატა კალათაში',
          icon: 'success',
          timer: 750,
          showConfirmButton: false,
        });
      },
      error: (err) => {
        this.playAudio('assets/sounds/error.mp3');

        console.error('Error adding to cart:', err);
        Swal.fire({
          text: 'ვერ მოხერხდა კალათაში დამატება',
          icon: 'error',
          timer: 1500,
          showConfirmButton: false,
        });
      }
    });
  }


  onSpicyChange(event: any) {
    this.spicyLevel = event.target.value ? Number(event.target.value) : 0;
    this.loadProducts();
  }

  resetFilters() {
    this.spicyLevel = 0;
    this.noNuts = false;
    this.vegan = false;
    this.nonSpicy = false;
    this.currentCategoryId = null;
    this.loadProducts();
  }
}
