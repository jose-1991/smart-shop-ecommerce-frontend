import { TestBed } from '@angular/core/testing';
import { CartService } from './cart.service';
import { Product } from '../models/product.model';

const mockProduct = (id: number, price: number, stock: number = 10): Product => ({
  id, name: `Product ${id}`, description: 'Desc', price, stock,
  imageUrl: '', brand: 'Brand', model: 'M1',
  rating: 4.5, reviewsCount: 10, featured: false,
  categoryId: 1, categoryName: 'Cat'
});

describe('CartService', () => {
  let service: CartService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CartService] });
    service = TestBed.inject(CartService);
    service.clear();
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('starts with empty cart', () => {
    expect(service.cart.items.length).toBe(0);
    expect(service.cart.total).toBe(0);
    expect(service.itemCount).toBe(0);
  });

  it('addItem adds a new product', () => {
    const p = mockProduct(1, 100);
    service.addItem(p, 2);

    expect(service.cart.items.length).toBe(1);
    expect(service.cart.items[0].quantity).toBe(2);
    expect(service.cart.total).toBe(200);
    expect(service.itemCount).toBe(2);
  });

  it('addItem increments quantity for existing product', () => {
    const p = mockProduct(1, 50);
    service.addItem(p, 1);
    service.addItem(p, 2);

    expect(service.cart.items.length).toBe(1);
    expect(service.cart.items[0].quantity).toBe(3);
    expect(service.cart.total).toBe(150);
  });

  it('addItem respects stock limit', () => {
    const p = mockProduct(1, 100, 5);
    service.addItem(p, 3);
    service.addItem(p, 10); // should cap at 5

    expect(service.cart.items[0].quantity).toBe(5);
  });

  it('removeItem removes the product', () => {
    const p1 = mockProduct(1, 100);
    const p2 = mockProduct(2, 200);
    service.addItem(p1);
    service.addItem(p2);
    service.removeItem(1);

    expect(service.cart.items.length).toBe(1);
    expect(service.cart.items[0].product.id).toBe(2);
  });

  it('updateQuantity changes quantity correctly', () => {
    const p = mockProduct(1, 100);
    service.addItem(p, 3);
    service.updateQuantity(1, 5);

    expect(service.cart.items[0].quantity).toBe(5);
    expect(service.cart.total).toBe(500);
  });

  it('updateQuantity with 0 removes item', () => {
    const p = mockProduct(1, 100);
    service.addItem(p, 2);
    service.updateQuantity(1, 0);

    expect(service.cart.items.length).toBe(0);
  });

  it('clear empties the cart', () => {
    service.addItem(mockProduct(1, 100));
    service.addItem(mockProduct(2, 200));
    service.clear();

    expect(service.cart.items.length).toBe(0);
    expect(service.cart.total).toBe(0);
  });

  it('calculates total correctly for multiple items', () => {
    service.addItem(mockProduct(1, 100), 2); // 200
    service.addItem(mockProduct(2, 50), 3);  // 150
    service.addItem(mockProduct(3, 75), 1);  // 75

    expect(service.cart.total).toBe(425);
    expect(service.itemCount).toBe(6);
  });
});
