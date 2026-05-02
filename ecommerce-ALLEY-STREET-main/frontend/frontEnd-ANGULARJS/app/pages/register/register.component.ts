import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RegisterService } from './register.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  submitted = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private registerService: RegisterService,
    private authService: AuthService
  ) {
    this.registerForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      telefone: ['', [Validators.required, Validators.pattern(/^\d{10,11}$/)]],
      nascimento: ['', [Validators.required]],
      endereco: ['', [Validators.required, Validators.minLength(5)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    this.submitted = true;
    this.successMessage = '';
    this.errorMessage = '';
    if (this.registerForm.valid) {
      this.registerService.register(this.registerForm.value).subscribe({
        next: () => {
          const { email, password } = this.registerForm.value;
          // Após cadastro, faz login automático
          this.authService.login({ email, password }).subscribe({
            next: (loginRes) => {
              try {
                window.localStorage.setItem('alley-street.auth.email', email);
                window.localStorage.setItem('alley-street.auth.mode', 'login');
                window.localStorage.setItem('alley-street.auth.password', password);
              } catch {}
              this.successMessage = 'Conta cadastrada com sucesso! Verifique seu email.';
              // Não redireciona automaticamente
            },
            error: (loginErr) => {
              this.successMessage = 'Conta cadastrada, mas houve erro ao logar automaticamente. Verifique seu email.';
            }
          });
        },
        error: (err) => {
          this.errorMessage = err?.error || 'Erro ao cadastrar. Tente novamente.';
        }
      });
    } else {
      this.errorMessage = 'Preencha todos os campos corretamente.';
    }
  }
}
