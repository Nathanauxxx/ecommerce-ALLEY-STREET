import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartLine } from '../models/cart.model';

@Injectable()
export class CartService {
  // v2 = reset/clean slate (ignore previous cart data)
  private static readonly STORAGE_KEY = 'alley-street.cart.v2';
  private readonly linesSubject = new BehaviorSubject<CartLine[]>(this.readInitial());

  readonly lines$ = this.linesSubject.asObservable();

  getLinesSnapshot(): CartLine[] {
    return this.linesSubject.value;
  }

  getCountSnapshot(): number {
    return this.linesSubject.value.reduce((sum, l) => sum + l.quantity, 0);
  }

  add(productId: number, quantity = 1): void {
    if (!Number.isFinite(productId)) {
      return;
    }

    const q = Math.max(1, Math.trunc(quantity));
    const current = this.linesSubject.value;
    const index = current.findIndex(l => l.productId === productId);

    const next = [...current];
    if (index >= 0) {
      next[index] = { ...next[index], quantity: next[index].quantity + q };
    } else {
      next.unshift({ productId, quantity: q });
    }

    this.set(next);
  }

  updateQuantity(productId: number, quantity: number): void {
    const q = Math.trunc(quantity);
    if (!Number.isFinite(q)) {
      return;
    }

    if (q <= 0) {
      this.remove(productId);
      return;
    }

    const current = this.linesSubject.value;
    const index = current.findIndex(l => l.productId === productId);
    if (index === -1) {
      return;
    }

    const next = [...current];
    next[index] = { ...next[index], quantity: q };
    this.set(next);
  }

  remove(productId: number): void {
    const current = this.linesSubject.value;
    const next = current.filter(l => l.productId !== productId);
    if (next.length === current.length) {
      return;
    }
    this.set(next);
  }

  clear(): void {
    this.set([]);
  }

  private set(lines: CartLine[]): void {
    this.linesSubject.next(lines);
    this.safeWrite(lines);
  }

  private readInitial(): CartLine[] {
    const stored = this.safeRead();
    return stored ?? [];
  }

  private safeRead(): CartLine[] | null {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return null;
      }

      const raw = window.localStorage.getItem(CartService.STORAGE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return null;
      }

      return (parsed as CartLine[])
        .filter(l => Number.isFinite(l.productId) && Number.isFinite(l.quantity))
        .map(l => ({ productId: l.productId, quantity: Math.max(1, Math.trunc(l.quantity)) }));
    } catch {
      return null;
    }
  }

  private safeWrite(lines: CartLine[]): void {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return;
      }
      window.localStorage.setItem(CartService.STORAGE_KEY, JSON.stringify(lines));
    } catch {
      // ignore
    }
  }
}
