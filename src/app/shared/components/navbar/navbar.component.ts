import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../../../core/services/auth.service';
import { CartService } from '../../../core/services/cart.service';
import { User } from '../../../core/models/user.model';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html'
})
export class NavbarComponent implements OnInit {
  currentUser$: Observable<User | null>;
  cartCount$: Observable<number> = new Observable();
  searchQuery = '';
  mobileMenuOpen = false;

  constructor(
    public auth: AuthService,
    private cart: CartService,
    private router: Router
  ) {
    this.currentUser$ = this.auth.currentUser$;
  }

  ngOnInit(): void {
    this.cartCount$ = new Observable(obs => {
      this.cart.cart$.subscribe(c => obs.next(c.itemCount));
    });
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { q: this.searchQuery.trim() } });
      this.searchQuery = '';
    }
  }

  logout(): void { this.auth.logout(); }
  toggleMobile(): void { this.mobileMenuOpen = !this.mobileMenuOpen; }
}
