import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CartService } from '../../core/services/cart.service';
import { OrderService } from '../../core/services/order.service';
import { Cart } from '../../core/models/cart.model';
import { OrderResponse } from '../../core/models/order.model';

@Component({ selector: 'app-checkout', templateUrl: './checkout.component.html' })
export class CheckoutComponent implements OnInit {
  shippingForm: FormGroup;
  paymentForm: FormGroup;
  cart!: Cart;
  paymentMethod: 'CREDIT_CARD' | 'QR_CODE' = 'CREDIT_CARD';
  loading = false;
  order: OrderResponse | null = null;
  qrCode: string | null = null;
  step = 1; // 1=shipping, 2=payment, 3=confirmation

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private orderService: OrderService,
    private router: Router,
    private snack: MatSnackBar
  ) {
    this.shippingForm = this.fb.group({
      address: ['', Validators.required],
      city:    ['', Validators.required],
      country: ['', Validators.required]
    });
    this.paymentForm = this.fb.group({
      cardNumber:     ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      cardHolderName: ['', Validators.required],
      expiryDate:     ['', [Validators.required, Validators.pattern(/^\d{2}\/\d{2}$/)]],
      cvv:            ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]]
    });
  }

  ngOnInit(): void {
    this.cart = this.cartService.cart;
    if (this.cart.items.length === 0) this.router.navigate(['/cart']);
  }

  nextStep(): void { this.step++; }
  prevStep(): void { this.step--; }

  placeOrder(): void {
    if (this.shippingForm.invalid) return;
    this.loading = true;
    const { address, city, country } = this.shippingForm.value;
    const orderReq = {
      items: this.cart.items.map(i => ({ productId: i.product.id, quantity: i.quantity })),
      shippingAddress: address, shippingCity: city, shippingCountry: country
    };

    this.orderService.createOrder(orderReq).subscribe({
      next: (ord) => {
        this.order = ord;
        this.processPayment(ord.id);
      },
      error: (e) => {
        this.loading = false;
        this.snack.open(e.error?.message || 'Error al crear el pedido', 'X', { duration: 4000, panelClass: 'error-snackbar' });
      }
    });
  }

  private processPayment(orderId: number): void {
    const payReq: any = { orderId, method: this.paymentMethod };
    if (this.paymentMethod === 'CREDIT_CARD') {
      const { cardNumber, cardHolderName, expiryDate, cvv } = this.paymentForm.value;
      Object.assign(payReq, { cardNumber, cardHolderName, expiryDate, cvv });
    }

    this.orderService.processPayment(payReq).subscribe({
      next: (payment) => {
        this.loading = false;
        if (this.paymentMethod === 'QR_CODE') {
          this.qrCode = payment.qrCode;
          this.step = 3;
        } else {
          this.cartService.clear();
          this.step = 3;
        }
      },
      error: (e) => {
        this.loading = false;
        this.snack.open(e.error?.message || 'Error al procesar el pago', 'X', { duration: 4000, panelClass: 'error-snackbar' });
      }
    });
  }

  confirmQR(): void {
    if (!this.order) return;
    this.loading = true;
    this.orderService.confirmQRPayment(this.order.id).subscribe({
      next: () => {
        this.loading = false;
        this.cartService.clear();
        this.snack.open('¡Pago confirmado! Pedido procesado.', '✓', { duration: 3000, panelClass: 'success-snackbar' });
      },
      error: () => { this.loading = false; }
    });
  }

  get shipping() { return this.cart.total >= 200 ? 0 : 15; }
  get total() { return this.cart.total + this.shipping; }

  formatCard(val: string): string {
    return val.replace(/\D/g,'').substring(0,16).replace(/(.{4})/g,'$1 ').trim();
  }
}
