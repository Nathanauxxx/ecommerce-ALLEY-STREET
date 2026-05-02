import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

export interface CheckoutItem {
  productId: number;
  quantity: number;
}

export interface CheckoutRequest {
  customer: {
    fullName: string;
    email: string;
    phone: string;
  };
  address: {
    cep: string;
    street: string;
    number: string;
    complement?: string;
    neighborhood: string;
    city: string;
    state: string;
  };
  paymentMethod: string;
  items: CheckoutItem[];
}

export interface CheckoutResponse {
  orderId: string;
  total: number;
}

@Injectable({ providedIn: 'root' })
export class CheckoutApiService {
  private readonly baseUrl = `${environment.apiBaseUrl}/api/checkout`;

  constructor(private http: HttpClient) {}

  checkout(payload: CheckoutRequest): Observable<CheckoutResponse> {
    return this.http.post<CheckoutResponse>(this.baseUrl, payload);
  }
}
