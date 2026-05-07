import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { of, throwError } from 'rxjs';
import { HomeComponent } from './home.component';
import { ProductService } from '../../core/services/product.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { StarRatingComponent } from '../../shared/components/star-rating/star-rating.component';
import { CartService } from '../../core/services/cart.service';
import { MatSnackBarModule } from '@angular/material/snack-bar';

const mockProducts = [
  { id: 1, name: 'TV Samsung', description: '', price: 999, stock: 5,
    imageUrl: '', brand: 'Samsung', model: 'M1', rating: 4.5,
    reviewsCount: 100, featured: true, categoryId: 1, categoryName: 'Televisores' }
];

const mockCategories = [
  { id: 1, name: 'Televisores', description: 'Smart TVs', imageUrl: '', icon: 'tv' }
];

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let productServiceSpy: jasmine.SpyObj<ProductService>;

  beforeEach(async () => {
    const spy = jasmine.createSpyObj('ProductService', ['getByCategory', 'getCategories']);
    spy.getCategories.and.returnValue(of(mockCategories));
    spy.getByCategory.and.returnValue(of(mockProducts));

    await TestBed.configureTestingModule({
      declarations: [HomeComponent, ProductCardComponent, StarRatingComponent],
      imports: [RouterTestingModule, HttpClientTestingModule, FormsModule, MatIconModule, MatSnackBarModule],
      providers: [{ provide: ProductService, useValue: spy },
                  { provide: CartService, useValue: { addItem: jasmine.createSpy(), cart$: of({ items:[], total:0, itemCount:0 }) } }]
    }).compileComponents();

    productServiceSpy = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('loads category sections on init', () => {
    expect(productServiceSpy.getCategories).toHaveBeenCalled();
    expect(productServiceSpy.getByCategory).toHaveBeenCalledWith(1);
    expect(component.categorySections.length).toBe(1);
    expect(component.categorySections[0].products[0].name).toBe('TV Samsung');
  });

  it('loads categories on init', () => {
    expect(component.categories.length).toBe(1);
  });

  it('loading is false after data loads', () => {
    expect(component.loading).toBeFalse();
  });

  it('getCategoryIcon returns emoji for known icon', () => {
    expect(component.getCategoryIcon('tv')).toBe('📺');
    expect(component.getCategoryIcon('laptop')).toBe('💻');
    expect(component.getCategoryIcon('unknown')).toBe('🔌');
  });

  it('handles service error gracefully', () => {
    productServiceSpy.getByCategory.and.returnValue(throwError(() => new Error('Server error')));
    component.ngOnInit();
    expect(component.loading).toBeFalse();
  });
});
