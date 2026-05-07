import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ProductService } from '../../../core/services/product.service';
import { Product, Category } from '../../../core/models/product.model';

interface CategorySection { category: Category; products: Product[]; }

@Component({ selector: 'app-product-list', templateUrl: './product-list.component.html' })
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: Category[] = [];
  categorySections: CategorySection[] = [];
  selectedCategory: number | null = null;
  sortBy = 'default';
  searchQuery = '';
  loading = true;

  constructor(private ps: ProductService, private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.ps.getCategories().subscribe({
      next: c => {
        this.categories = c;
        this.route.queryParams.subscribe(params => {
          this.selectedCategory = params['category'] ? +params['category'] : null;
          this.searchQuery = params['q'] || '';
          this.loadProducts();
        });
      },
      error: () => { this.loading = false; }
    });
  }

  loadProducts(): void {
    this.loading = true;
    this.categorySections = [];

    if (this.searchQuery) {
      this.ps.search(this.searchQuery).subscribe({
        next: p => { this.products = p; this.applySort(); this.loading = false; },
        error: () => this.loading = false
      });
    } else if (this.selectedCategory) {
      this.ps.getByCategory(this.selectedCategory).subscribe({
        next: p => { this.products = p; this.applySort(); this.loading = false; },
        error: () => this.loading = false
      });
    } else {
      // "Todos" — cargar por categoría para mostrar secciones agrupadas
      const requests = this.categories.map(cat => this.ps.getByCategory(cat.id));
      forkJoin(requests).subscribe({
        next: results => {
          this.categorySections = this.categories
            .map((cat, i) => ({ category: cat, products: results[i] }))
            .filter(s => s.products.length > 0);
          this.products = results.flat();
          this.filtered = [...this.products];
          this.loading = false;
        },
        error: () => this.loading = false
      });
    }
  }

  filterByCategory(id: number | null): void {
    this.router.navigate([], { queryParams: id ? { category: id } : {}, replaceUrl: true });
  }

  applySort(): void {
    this.filtered = [...this.products];
    if (this.sortBy === 'price-asc')  this.filtered.sort((a, b) => a.price - b.price);
    if (this.sortBy === 'price-desc') this.filtered.sort((a, b) => b.price - a.price);
    if (this.sortBy === 'rating')     this.filtered.sort((a, b) => b.rating - a.rating);
    if (this.categorySections.length && this.sortBy !== 'default') {
      this.categorySections = [];
    }
  }

  get showGrouped(): boolean {
    return !this.searchQuery && !this.selectedCategory && this.sortBy === 'default' && this.categorySections.length > 0;
  }

  get selectedCategoryName(): string {
    return this.categories.find(c => c.id === this.selectedCategory)?.name || '';
  }

  categoryIcons: Record<string, string> = {
    tv: '📺', kitchen: '🧊', washer: '🫧', microwave: '📡',
    ac: '❄️', audio: '🔊', laptop: '💻', phone: '📱'
  };

  getCategoryIcon(icon: string): string {
    return this.categoryIcons[icon] || '🔌';
  }
}
