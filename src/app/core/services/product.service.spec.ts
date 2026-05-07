import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { environment } from '../../../environments/environment';
import { Product, Category } from '../models/product.model';

const mockProduct: Product = {
  id: 1, name: 'Samsung QLED 55"', description: 'Smart TV 4K',
  price: 1299.99, stock: 10, imageUrl: '', brand: 'Samsung',
  model: 'QN55Q80C', rating: 4.8, reviewsCount: 245,
  featured: true, categoryId: 1, categoryName: 'Televisores'
};

const mockCategory: Category = {
  id: 1, name: 'Televisores', description: 'TVs', imageUrl: '', icon: 'tv'
};

describe('ProductService', () => {
  let service: ProductService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [ProductService]
    });
    service = TestBed.inject(ProductService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('should be created', () => expect(service).toBeTruthy());

  it('getAll fetches all products', () => {
    service.getAll().subscribe(products => {
      expect(products.length).toBe(1);
      expect(products[0].name).toBe('Samsung QLED 55"');
    });
    const req = http.expectOne(`${environment.apiUrl}/products`);
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('getFeatured fetches featured products', () => {
    service.getFeatured().subscribe(products => {
      expect(products[0].featured).toBeTrue();
    });
    const req = http.expectOne(`${environment.apiUrl}/products/featured`);
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('getById fetches single product', () => {
    service.getById(1).subscribe(p => {
      expect(p.id).toBe(1);
      expect(p.brand).toBe('Samsung');
    });
    const req = http.expectOne(`${environment.apiUrl}/products/1`);
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });

  it('getByCategory fetches products by category', () => {
    service.getByCategory(1).subscribe(products => {
      expect(products[0].categoryId).toBe(1);
    });
    const req = http.expectOne(`${environment.apiUrl}/products/category/1`);
    expect(req.request.method).toBe('GET');
    req.flush([mockProduct]);
  });

  it('search sends query param', () => {
    service.search('samsung').subscribe(products => {
      expect(products.length).toBe(1);
    });
    const req = http.expectOne(r => r.url === `${environment.apiUrl}/products/search`);
    expect(req.request.params.get('q')).toBe('samsung');
    req.flush([mockProduct]);
  });

  it('getCategories fetches categories', () => {
    service.getCategories().subscribe(cats => {
      expect(cats[0].name).toBe('Televisores');
    });
    const req = http.expectOne(`${environment.apiUrl}/categories`);
    expect(req.request.method).toBe('GET');
    req.flush([mockCategory]);
  });
});
