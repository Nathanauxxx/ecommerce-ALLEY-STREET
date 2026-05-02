import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable()
export class WishlistService {
  private static readonly STORAGE_KEY = 'alley-street.wishlist.v1';

  private ids = new Set<number>();
  private readonly idsSubject = new BehaviorSubject<readonly number[]>([]);

  readonly ids$ = this.idsSubject.asObservable();

  constructor() {
    const stored = this.safeRead();
    this.ids = new Set(stored ?? []);
    this.emit();

    if (!stored) {
      this.safeWrite();
    }
  }

  isSaved(productId: number | null | undefined): boolean {
    if (!Number.isFinite(productId)) {
      return false;
    }
    return this.ids.has(productId as number);
  }

  toggle(productId: number | null | undefined): void {
    if (!Number.isFinite(productId)) {
      return;
    }

    const id = productId as number;
    if (this.ids.has(id)) {
      this.ids.delete(id);
    } else {
      this.ids.add(id);
    }

    this.emit();
    this.safeWrite();
  }

  clear(): void {
    this.ids.clear();
    this.emit();
    this.safeWrite();
  }

  getCountSnapshot(): number {
    return this.ids.size;
  }

  private emit(): void {
    this.idsSubject.next(Object.freeze(Array.from(this.ids)));
  }

  private safeRead(): number[] | null {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return null;
      }

      const raw = window.localStorage.getItem(WishlistService.STORAGE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) {
        return null;
      }

      return (parsed as unknown[])
        .map(v => Number(v))
        .filter(v => Number.isFinite(v))
        .map(v => Math.trunc(v));
    } catch {
      return null;
    }
  }

  private safeWrite(): void {
    try {
      if (typeof window === 'undefined' || !window.localStorage) {
        return;
      }
      window.localStorage.setItem(WishlistService.STORAGE_KEY, JSON.stringify(Array.from(this.ids)));
    } catch {
      // ignore
    }
  }
}
