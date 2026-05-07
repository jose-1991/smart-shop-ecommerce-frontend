import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { ProductService } from '../../core/services/product.service';
import { Product, Category } from '../../core/models/product.model';

export interface CategorySection {
  category: Category;
  products: Product[];
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  categorySections: CategorySection[] = [];
  categories: Category[] = [];
  searchQuery = '';
  loading = true;

  constructor(private productService: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.productService.getCategories().subscribe({
      next: cats => {
        this.categories = cats;
        const requests = cats.map(cat => this.productService.getByCategory(cat.id));
        if (requests.length === 0) { this.loading = false; return; }
        forkJoin(requests).subscribe({
          next: results => {
            this.categorySections = cats
              .map((cat, i) => ({ category: cat, products: results[i].slice(0, 4) }))
              .filter(s => s.products.length > 0);
            this.loading = false;
          },
          error: () => { this.loading = false; }
        });
      },
      error: () => { this.loading = false; }
    });
  }

  search(): void {
    if (this.searchQuery.trim()) {
      this.router.navigate(['/products'], { queryParams: { q: this.searchQuery.trim() } });
    }
  }

  goToCategory(id: number): void {
    this.router.navigate(['/products'], { queryParams: { category: id } });
  }

  categoryIcons: Record<string, string> = {
    tv: '📺', kitchen: '🧊', washer: '🫧', microwave: '📡',
    ac: '❄️', audio: '🔊', laptop: '💻', phone: '📱'
  };

  getCategoryIcon(icon: string): string {
    return this.categoryIcons[icon] || '🔌';
  }
}
