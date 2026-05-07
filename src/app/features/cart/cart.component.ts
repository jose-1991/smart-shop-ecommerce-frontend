import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { Cart } from '../../core/models/cart.model';
import { Observable } from 'rxjs';

@Component({ selector: 'app-cart', templateUrl: './cart.component.html' })
export class CartComponent {
  cart$: Observable<Cart>;

  constructor(
    public cartService: CartService,
    public auth: AuthService,
    private router: Router
  ) {
    this.cart$ = this.cartService.cart$;
  }

  removeItem(productId: number): void {
    this.cartService.removeItem(productId);
  }

  updateQty(productId: number, qty: number): void {
    this.cartService.updateQuantity(productId, qty);
  }

  clearCart(): void {
    this.cartService.clear();
  }

  goToCheckout(): void {
    if (this.auth.isLoggedIn) {
      this.router.navigate(['/checkout']);
    } else {
      this.router.navigate(['/auth/login']);
    }
  }
}
