import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  template: `
    <div class="bg-white rounded-2xl overflow-hidden shadow-card card-hover cursor-pointer flex flex-col h-full"
         (click)="goToProduct()">
      <div class="relative overflow-hidden bg-white h-48 flex items-center justify-center p-4">
        <img [src]="product.imageUrl" [alt]="product.name"
             class="max-w-full max-h-full object-contain transition-transform duration-300 hover:scale-105"
             (error)="onImgError($event)">
        <span *ngIf="product.featured"
              class="absolute top-2 left-2 badge bg-orange-100 text-orange-700 font-medium">
          ⭐ Destacado
        </span>
        <span *ngIf="product.stock <= 5 && product.stock > 0"
              class="absolute top-2 right-2 badge bg-red-100 text-red-600">
          ¡Últimas {{product.stock}}!
        </span>
        <span *ngIf="product.stock === 0"
              class="absolute top-2 right-2 badge bg-gray-200 text-gray-500">
          Agotado
        </span>
      </div>
      <div class="p-4 flex flex-col flex-1">
        <span class="text-xs text-blue-600 font-medium uppercase tracking-wide">{{product.brand}}</span>
        <h3 class="text-sm font-semibold text-gray-800 mt-1 mb-1 line-clamp-2 leading-tight">{{product.name}}</h3>
        <app-star-rating [rating]="product.rating" [count]="product.reviewsCount" class="mb-2"></app-star-rating>
        <div class="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <span class="text-xl font-bold text-blue-800">\${{product.price | number:'1.2-2'}}</span>
          <button (click)="addToCart($event)"
                  [disabled]="product.stock === 0"
                  class="bg-blue-700 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-blue-800 transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1">
            <mat-icon class="text-sm" style="font-size:16px;height:16px;width:16px;">add_shopping_cart</mat-icon>
            Agregar
          </button>
        </div>
      </div>
    </div>
  `
})
export class ProductCardComponent {
  @Input() product!: Product;

  constructor(private cart: CartService, private router: Router, private snack: MatSnackBar) {}

  goToProduct(): void {
    this.router.navigate(['/products', this.product.id]);
  }

  addToCart(e: Event): void {
    e.stopPropagation();
    this.cart.addItem(this.product);
    this.snack.open(`${this.product.name} agregado al carrito`, '✓', {
      duration: 2000, panelClass: 'success-snackbar',
      horizontalPosition: 'right', verticalPosition: 'bottom'
    });
  }

  onImgError(e: Event): void {
    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x300?text=SmartShop';
  }
}
