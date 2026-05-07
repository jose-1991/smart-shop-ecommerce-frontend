import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Cart, CartItem } from '../models/cart.model';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartSubject = new BehaviorSubject<Cart>(this.loadCart());
  cart$ = this.cartSubject.asObservable();

  get cart(): Cart { return this.cartSubject.value; }
  get itemCount(): number { return this.cart.itemCount; }

  addItem(product: Product, quantity: number = 1): void {
    const cart = { ...this.cart };
    const existing = cart.items.find(i => i.product.id === product.id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.stock);
    } else {
      cart.items = [...cart.items, { product, quantity }];
    }
    this.updateCart(cart);
  }

  removeItem(productId: number): void {
    const cart = { ...this.cart, items: this.cart.items.filter(i => i.product.id !== productId) };
    this.updateCart(cart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const cart = { ...this.cart };
    const item = cart.items.find(i => i.product.id === productId);
    if (item) {
      if (quantity <= 0) {
        cart.items = cart.items.filter(i => i.product.id !== productId);
      } else {
        item.quantity = Math.min(quantity, item.product.stock);
      }
    }
    this.updateCart(cart);
  }

  clear(): void {
    const empty: Cart = { items: [], total: 0, itemCount: 0 };
    this.cartSubject.next(empty);
    localStorage.removeItem('cart');
  }

  private updateCart(cart: Cart): void {
    cart.total = cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    cart.itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);
    this.cartSubject.next(cart);
    localStorage.setItem('cart', JSON.stringify(cart));
  }

  private loadCart(): Cart {
    try {
      const raw = localStorage.getItem('cart');
      if (raw) {
        const cart = JSON.parse(raw) as Cart;
        cart.total = cart.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
        cart.itemCount = cart.items.reduce((s, i) => s + i.quantity, 0);
        return cart;
      }
    } catch { /* ignore */ }
    return { items: [], total: 0, itemCount: 0 };
  }
}
