import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductApiService } from '../../services/product-api.service';
import { AdminController, AdminProductForm } from '../../controllers/admin.controller';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  form: AdminProductForm;
  errors: string[] = [];
  isEditing = false;

  adminUser = '';
  adminPass = '';

  private readonly authStorageKey = 'alley-street.admin.basic.v1';

  constructor(
    private productApi: ProductApiService,
    private adminController: AdminController
  ) {
    this.form = this.adminController.createEmptyForm();

    const saved = this.readSavedAuth();
    if (saved) {
      this.adminUser = saved.user;
      this.adminPass = saved.pass;
    }
  }

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.productApi.getAll().subscribe({
      next: products => {
        this.products = products;
      },
      error: () => {
        this.products = [];
        this.errors = ['Não foi possível carregar produtos do backend.'];
      }
    });
  }

  startCreate(): void {
    this.errors = [];
    this.isEditing = false;
    this.form = this.adminController.createEmptyForm();
  }

  startEdit(product: Product): void {
    this.errors = [];
    this.isEditing = true;
    this.form = {
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      image: product.image,
      description: product.description,
      colors: product.colors ?? null,
      badge: product.badge ?? ''
    };
  }

  submit(): void {
    this.errors = this.adminController.validate(this.form);
    if (this.errors.length) {
      return;
    }

    const auth = this.getAuthHeaderOrSave();

    if (this.isEditing) {
      const updated = this.adminController.toUpdatePayload(this.form);
      const { id, ...payload } = updated;
      this.productApi.update(id, payload, auth).subscribe({
        next: () => {
          this.refresh();
          this.startCreate();
        },
        error: err => {
          this.errors = [this.humanizeAdminError(err, 'Não foi possível salvar no backend.')];
        }
      });
    } else {
      const payload = this.adminController.toCreatePayload(this.form);
      this.productApi.create(payload, auth).subscribe({
        next: () => {
          this.refresh();
          this.startCreate();
        },
        error: err => {
          this.errors = [this.humanizeAdminError(err, 'Não foi possível cadastrar no backend.')];
        }
      });
    }
  }

  remove(product: Product): void {
    this.errors = [];
    const ok = confirm(`Excluir "${product.name}"?`);
    if (!ok) {
      return;
    }

    const auth = this.getAuthHeaderOrSave();
    this.productApi.delete(product.id, auth).subscribe({
      next: () => {
        this.refresh();

        if (this.isEditing && this.form.id === product.id) {
          this.startCreate();
        }
      },
      error: err => {
        this.errors = [this.humanizeAdminError(err, 'Não foi possível excluir no backend.')];
      }
    });
  }

  private getAuthHeaderOrSave(): string {
    const user = (this.adminUser || '').trim();
    const pass = this.adminPass || '';
    if (user && pass) {
      this.saveAuth(user, pass);
      return `Basic ${btoa(`${user}:${pass}`)}`;
    }
    return '';
  }

  private humanizeAdminError(err: any, fallback: string): string {
    if (err?.status === 401 || err?.status === 403) {
      return 'Sem permissão. Confira usuário/senha do Admin.';
    }
    return fallback;
  }

  private saveAuth(user: string, pass: string): void {
    try {
      localStorage.setItem(this.authStorageKey, JSON.stringify({ user, pass }));
    } catch {
      // ignore
    }
  }

  private readSavedAuth(): { user: string; pass: string } | null {
    try {
      const raw = localStorage.getItem(this.authStorageKey);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (typeof parsed?.user !== 'string' || typeof parsed?.pass !== 'string') return null;
      return { user: parsed.user, pass: parsed.pass };
    } catch {
      return null;
    }
  }
}
