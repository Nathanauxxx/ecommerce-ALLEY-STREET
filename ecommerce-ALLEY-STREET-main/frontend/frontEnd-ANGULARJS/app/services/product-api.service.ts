import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly baseUrl = `${environment.apiBaseUrl}/api/products`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.baseUrl);
  }

  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/${id}`);
  }

  create(payload: Omit<Product, 'id'>, authHeader?: string): Observable<Product> {
    const headers = authHeader ? new HttpHeaders({ Authorization: authHeader }) : undefined;
    return this.http.post<Product>(this.baseUrl, payload, { headers });
  }

  update(id: number, payload: Omit<Product, 'id'>, authHeader?: string): Observable<Product> {
    const headers = authHeader ? new HttpHeaders({ Authorization: authHeader }) : undefined;
    return this.http.put<Product>(`${this.baseUrl}/${id}`, payload, { headers });
  }

  delete(id: number, authHeader?: string): Observable<void> {
    const headers = authHeader ? new HttpHeaders({ Authorization: authHeader }) : undefined;
    return this.http.delete<void>(`${this.baseUrl}/${id}`, { headers });
  }
}
