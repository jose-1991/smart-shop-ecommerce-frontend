export type OrderStatus =
  | 'PENDING' | 'CONFIRMED' | 'PROCESSING'
  | 'SHIPPED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY'
  | 'DELIVERED' | 'CANCELLED';

export type PaymentMethod = 'CREDIT_CARD' | 'QR_CODE';
export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export interface OrderItemRequest {
  productId: number;
  quantity: number;
}

export interface OrderRequest {
  items: OrderItemRequest[];
  shippingAddress: string;
  shippingCity: string;
  shippingCountry: string;
}

export interface OrderItemDTO {
  productName: string;
  imageUrl: string;
  quantity: number;
  price: number;
}

export interface OrderResponse {
  id: number;
  status: OrderStatus;
  totalAmount: number;
  trackingNumber: string;
  shippingAddress: string;
  shippingCity: string;
  shippingCountry: string;
  estimatedDelivery: string;
  createdAt: string;
  items: OrderItemDTO[];
  paymentMethod?: PaymentMethod;
  paymentStatus?: PaymentStatus;
  qrCode?: string;
}

export interface TrackingEvent {
  status: OrderStatus;
  description: string;
  timestamp: string | null;
  completed: boolean;
}

export interface TrackingResponse {
  orderId: number;
  trackingNumber: string;
  currentStatus: OrderStatus;
  estimatedDelivery: string;
  createdAt: string;
  shippingAddress: string;
  shippingCity: string;
  shippingCountry: string;
  totalAmount: number;
  events: TrackingEvent[];
  items: OrderItemDTO[];
}

export interface PaymentRequest {
  orderId: number;
  method: PaymentMethod;
  cardNumber?: string;
  cardHolderName?: string;
  expiryDate?: string;
  cvv?: string;
}
