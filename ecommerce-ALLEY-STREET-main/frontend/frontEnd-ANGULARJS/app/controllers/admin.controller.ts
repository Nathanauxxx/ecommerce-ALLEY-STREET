import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

export interface AdminProductForm {
  id?: number;
  name: string;
  category: string;
  price: number | null;
  image: string;
  description: string;
  colors?: number | null;
  badge?: string;
}

@Injectable()
export class AdminController {
  createEmptyForm(): AdminProductForm {
    return {
      name: '',
      category: '',
      price: null,
      image: '',
      description: '',
      colors: null,
      badge: ''
    };
  }

  validate(form: AdminProductForm): string[] {
    const errors: string[] = [];

    if (!this.hasMinText(form.name, 2)) {
      errors.push('Nome é obrigatório (mín. 2 caracteres).');
    }

    if (!this.hasMinText(form.category, 2)) {
      errors.push('Categoria é obrigatória (mín. 2 caracteres).');
    }

    if (!this.hasMinText(form.description, 2)) {
      errors.push('Descrição é obrigatória (mín. 2 caracteres).');
    }

    if (form.price === null || Number.isNaN(form.price)) {
      errors.push('Preço é obrigatório.');
    } else if (form.price < 0) {
      errors.push('Preço não pode ser negativo.');
    }

    if (!this.hasMinText(form.image, 1)) {
      errors.push('Imagem é obrigatória (URL ou caminho em assets).');
    }

    if (form.colors !== undefined && form.colors !== null) {
      if (!Number.isFinite(form.colors) || form.colors < 0) {
        errors.push('Cores deve ser um número válido (0 ou maior).');
      }
    }

    return errors;
  }

  toCreatePayload(form: AdminProductForm): Omit<Product, 'id'> {
    return {
      name: this.cleanText(form.name),
      category: this.cleanText(form.category),
      price: Number(form.price ?? 0),
      image: this.cleanText(form.image),
      description: this.cleanText(form.description),
      colors: this.toOptionalInt(form.colors),
      badge: this.toOptionalText(form.badge)
    };
  }

  toUpdatePayload(form: AdminProductForm): Product {
    if (!form.id) {
      throw new Error('Missing product id for update');
    }

    return {
      id: form.id,
      ...this.toCreatePayload(form)
    };
  }

  private hasMinText(value: string, min: number): boolean {
    return !!(value && value.trim().length >= min);
  }

  private cleanText(value: string): string {
    return (value ?? '').trim();
  }

  private toOptionalText(value?: string): string | undefined {
    const v = (value ?? '').trim();
    return v ? v : undefined;
  }

  private toOptionalInt(value?: number | null): number | undefined {
    if (value === undefined || value === null) {
      return undefined;
    }

    const n = Math.trunc(value);
    return Number.isFinite(n) ? n : undefined;
  }
}
