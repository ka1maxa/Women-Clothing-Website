import { Component, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../core/services/auth.service';

function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirm = group.get('confirm')?.value;
  return password === confirm ? null : { mismatch: true };
}

@Component({
  selector: 'app-auth',
  imports: [ReactiveFormsModule, MatIconModule],
  templateUrl: './auth.component.html',
  styleUrl: './auth.component.scss',
})
export class AuthComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  readonly auth = inject(AuthService);

  readonly mode = signal<'login' | 'register'>('login');
  readonly error = signal('');
  readonly info = signal('');
  readonly showPassword = signal(false);

  readonly socials = [
    { name: 'Apple', icon: '/images/apple.png' },
    { name: 'Google', icon: '/images/google.png' },
    { name: 'Facebook', icon: '/images/facebook.png' },
  ];

  readonly loginForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  readonly registerForm = this.fb.nonNullable.group(
    {
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', Validators.required],
      terms: [false, Validators.requiredTrue],
    },
    { validators: passwordsMatch }
  );

  setMode(mode: 'login' | 'register'): void {
    this.mode.set(mode);
    this.error.set('');
    this.info.set('');
  }

  forgot(): void {
    this.error.set('');
    this.info.set('Password reset is not available in this demo. Please create a new account.');
  }

  social(name: string): void {
    this.error.set('');
    this.info.set(`${name} sign in is not available in this demo.`);
  }

  submitLogin(): void {
    this.info.set('');
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }
    const { email, password } = this.loginForm.getRawValue();
    this.handleResult(this.auth.login(email, password));
  }

  submitRegister(): void {
    this.info.set('');
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }
    const { name, email, password } = this.registerForm.getRawValue();
    this.handleResult(this.auth.register(name, email, password));
  }

  logout(): void {
    this.auth.logout();
    this.loginForm.reset();
    this.registerForm.reset();
  }

  private handleResult(result: { ok: boolean; error?: string }): void {
    if (!result.ok) {
      this.error.set(result.error ?? 'Something went wrong');
      return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/shop';
    this.router.navigateByUrl(returnUrl);
  }
}