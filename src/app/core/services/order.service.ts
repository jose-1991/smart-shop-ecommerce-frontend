import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { OrderRequest, OrderResponse, PaymentRequest, TrackingResponse } from '../models/order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private apiUrl = `${environment.apiUrl}/orders`;
  private payUrl = `${environment.apiUrl}/payments`;

  constructor(private http: HttpClient) {}

  createOrder(request: OrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.apiUrl, request);
  }

  getMyOrders(): Observable<OrderResponse[]> {
    return this.http.get<OrderResponse[]>(`${this.apiUrl}/my`);
  }

  trackByNumber(trackingNumber: string): Observable<TrackingResponse> {
    return this.http.get<TrackingResponse>(`${this.apiUrl}/track/${trackingNumber}`);
  }

  trackById(orderId: number): Observable<TrackingResponse> {
    return this.http.get<TrackingResponse>(`${this.apiUrl}/${orderId}/tracking`);
  }

  processPayment(request: PaymentRequest): Observable<any> {
    return this.http.post(`${this.payUrl}/process`, request);
  }

  confirmQRPayment(orderId: number): Observable<any> {
    return this.http.post(`${this.payUrl}/confirm-qr/${orderId}`, {});
  }
}
