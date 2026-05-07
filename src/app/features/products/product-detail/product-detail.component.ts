import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductService } from '../../../core/services/product.service';
import { CartService } from '../../../core/services/cart.service';
import { Product } from '../../../core/models/product.model';

@Component({ selector: 'app-product-detail', templateUrl: './product-detail.component.html' })
export class ProductDetailComponent implements OnInit {
  product: Product | null = null;
  related: Product[] = [];
  quantity = 1;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private ps: ProductService,
    private cart: CartService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(p => {
      this.loading = true;
      this.ps.getById(+p['id']).subscribe({
        next: prod => {
          this.product = prod;
          this.loading = false;
          this.ps.getByCategory(prod.categoryId).subscribe(r =>
            this.related = r.filter(x => x.id !== prod.id).slice(0, 4)
          );
        },
        error: () => { this.loading = false; this.router.navigate(['/products']); }
      });
    });
  }

  addToCart(): void {
    if (!this.product) return;
    this.cart.addItem(this.product, this.quantity);
    this.snack.open(`${this.product.name} agregado al carrito`, '🛒 Ver carrito', {
      duration: 3000, panelClass: 'success-snackbar',
      horizontalPosition: 'right', verticalPosition: 'bottom'
    }).onAction().subscribe(() => this.router.navigate(['/cart']));
  }

  buyNow(): void {
    if (!this.product) return;
    this.cart.addItem(this.product, this.quantity);
    this.router.navigate(['/cart']);
  }

  changeQty(delta: number): void {
    const max = this.product?.stock ?? 1;
    this.quantity = Math.min(Math.max(1, this.quantity + delta), max);
  }

  get stars(): number[] { return [1,2,3,4,5]; }
}
