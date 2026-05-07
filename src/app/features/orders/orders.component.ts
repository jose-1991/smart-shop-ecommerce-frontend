import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { OrderService } from '../../core/services/order.service';
import { OrderResponse } from '../../core/models/order.model';

@Component({ selector: 'app-orders', templateUrl: './orders.component.html' })
export class OrdersComponent implements OnInit {
  orders: OrderResponse[] = [];
  loading = true;

  statusLabels: Record<string, string> = {
    PENDING: 'Pendiente', CONFIRMED: 'Confirmado', PROCESSING: 'En preparación',
    SHIPPED: 'Enviado', IN_TRANSIT: 'En tránsito', OUT_FOR_DELIVERY: 'En camino',
    DELIVERED: 'Entregado', CANCELLED: 'Cancelado'
  };

  statusColors: Record<string, string> = {
    PENDING: 'bg-yellow-100 text-yellow-700', CONFIRMED: 'bg-blue-100 text-blue-700',
    PROCESSING: 'bg-indigo-100 text-indigo-700', SHIPPED: 'bg-purple-100 text-purple-700',
    IN_TRANSIT: 'bg-orange-100 text-orange-700', OUT_FOR_DELIVERY: 'bg-amber-100 text-amber-700',
    DELIVERED: 'bg-green-100 text-green-700', CANCELLED: 'bg-red-100 text-red-700'
  };

  constructor(private orderService: OrderService, private router: Router) {}

  ngOnInit(): void {
    this.orderService.getMyOrders().subscribe({
      next: o => { this.orders = o; this.loading = false; },
      error: () => this.loading = false
    });
  }

  track(trackingNumber: string): void {
    this.router.navigate(['/tracking'], { queryParams: { n: trackingNumber } });
  }
}
