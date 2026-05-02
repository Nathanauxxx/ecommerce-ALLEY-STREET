import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface RegisterPayload {
  nome: string;
  email: string;
  password: string;
  telefone: string;
  nascimento: string;
  endereco: string;
}

@Injectable({ providedIn: 'root' })
export class RegisterService {
  private apiUrl = '/api/users/register';

  constructor(private http: HttpClient) {}

  register(payload: RegisterPayload): Observable<any> {
    return this.http.post(this.apiUrl, payload);
  }
}
