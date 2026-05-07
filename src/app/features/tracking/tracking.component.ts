import { Component } from '@angular/core';
import { OrderService } from '../../core/services/order.service';
import { TrackingResponse } from '../../core/models/order.model';

@Component({ selector: 'app-tracking', templateUrl: './tracking.component.html' })
export class TrackingComponent {
  trackingNumber = '';
  result: TrackingResponse | null = null;
  loading = false;
  error = '';

  constructor(private orderService: OrderService) {}

  search(): void {
    if (!this.trackingNumber.trim()) return;
    this.loading = true;
    this.error = '';
    this.result = null;
    this.orderService.trackByNumber(this.trackingNumber.trim()).subscribe({
      next: r => { this.result = r; this.loading = false; },
      error: () => {
        this.loading = false;
        this.error = 'No encontramos un pedido con ese número de seguimiento.';
      }
    });
  }

  statusLabels: Record<string, string> = {
    PENDING:           'Pendiente',
    CONFIRMED:         'Confirmado',
    PROCESSING:        'En preparación',
    SHIPPED:           'Enviado',
    IN_TRANSIT:        'En tránsito',
    OUT_FOR_DELIVERY:  'En camino',
    DELIVERED:         'Entregado',
    CANCELLED:         'Cancelado'
  };

  statusColors: Record<string, string> = {
    PENDING:          'bg-yellow-100 text-yellow-700',
    CONFIRMED:        'bg-blue-100 text-blue-700',
    PROCESSING:       'bg-indigo-100 text-indigo-700',
    SHIPPED:          'bg-purple-100 text-purple-700',
    IN_TRANSIT:       'bg-orange-100 text-orange-700',
    OUT_FOR_DELIVERY: 'bg-amber-100 text-amber-700',
    DELIVERED:        'bg-green-100 text-green-700',
    CANCELLED:        'bg-red-100 text-red-700'
  };

  stepIcons: Record<string, string> = {
    PENDING:           'hourglass_empty',
    CONFIRMED:         'check_circle',
    PROCESSING:        'inventory',
    SHIPPED:           'local_shipping',
    IN_TRANSIT:        'directions_car',
    OUT_FOR_DELIVERY:  'delivery_dining',
    DELIVERED:         'home',
    CANCELLED:         'cancel'
  };
}
