import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { BehaviorSubject } from 'rxjs';
import { CartComponent } from './cart.component';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';
import { Cart } from '../../core/models/cart.model';

const mockCart: Cart = {
  items: [
    {
      product: {
        id: 1, name: 'TV Samsung', description: '', price: 999.99, stock: 10,
        imageUrl: '', brand: 'Samsung', model: 'M1', rating: 4.5,
        reviewsCount: 100, featured: true, categoryId: 1, categoryName: 'TVs'
      },
      quantity: 2
    }
  ],
  total: 1999.98,
  itemCount: 2
};

describe('CartComponent', () => {
  let component: CartComponent;
  let fixture: ComponentFixture<CartComponent>;
  let cartSubject: BehaviorSubject<Cart>;
  let cartServiceSpy: jasmine.SpyObj<CartService>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;

  beforeEach(async () => {
    cartSubject = new BehaviorSubject<Cart>(mockCart);
    cartServiceSpy = jasmine.createSpyObj('CartService', ['removeItem', 'updateQuantity', 'clear']);
    Object.defineProperty(cartServiceSpy, 'cart$', { get: () => cartSubject.asObservable() });

    authServiceSpy = jasmine.createSpyObj('AuthService', [], { isLoggedIn: true });

    await TestBed.configureTestingModule({
      declarations: [CartComponent],
      imports: [RouterTestingModule, CommonModule, MatIconModule],
      providers: [
        { provide: CartService, useValue: cartServiceSpy },
        { provide: AuthService, useValue: authServiceSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => expect(component).toBeTruthy());

  it('removeItem delegates to CartService', () => {
    component.removeItem(1);
    expect(cartServiceSpy.removeItem).toHaveBeenCalledWith(1);
  });

  it('updateQty delegates to CartService', () => {
    component.updateQty(1, 3);
    expect(cartServiceSpy.updateQuantity).toHaveBeenCalledWith(1, 3);
  });

  it('clearCart delegates to CartService', () => {
    component.clearCart();
    expect(cartServiceSpy.clear).toHaveBeenCalled();
  });

  it('goToCheckout navigates to /checkout when logged in', () => {
    const router = TestBed.inject(RouterTestingModule as any);
    spyOn(component['router'], 'navigate');
    component.goToCheckout();
    expect(component['router'].navigate).toHaveBeenCalledWith(['/checkout']);
  });

  it('goToCheckout navigates to login when not logged in', () => {
    Object.defineProperty(authServiceSpy, 'isLoggedIn', { get: () => false });
    spyOn(component['router'], 'navigate');
    component.goToCheckout();
    expect(component['router'].navigate).toHaveBeenCalledWith(['/auth/login']);
  });
});
