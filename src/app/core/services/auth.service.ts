import { Injectable, computed, inject, signal } from '@angular/core';
import { StorageService } from './storage.service';
import { User } from '../models/user.model';

export interface AuthResult {
  ok: boolean;
  error?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private storage = inject(StorageService);
  private readonly USERS_KEY = 'users';
  private readonly SESSION_KEY = 'currentUser';

  private current = signal<User | null>(
    this.storage.get<User | null>(this.SESSION_KEY, null)
  );

  readonly user = this.current.asReadonly();
  readonly isLoggedIn = computed(() => this.current() !== null);

  register(name: string, email: string, password: string): AuthResult {
    const users = this.storage.get<User[]>(this.USERS_KEY, []);
    const normalized = email.trim().toLowerCase();

    if (users.some(u => u.email === normalized)) {
      return { ok: false, error: 'A user with this email already exists' };
    }

    const user: User = { id: Date.now(), name: name.trim(), email: normalized, password };
    this.storage.set(this.USERS_KEY, [...users, user]);
    this.startSession(user);
    return { ok: true };
  }

  login(email: string, password: string): AuthResult {
    const users = this.storage.get<User[]>(this.USERS_KEY, []);
    const user = users.find(
      u => u.email === email.trim().toLowerCase() && u.password === password
    );

    if (!user) {
      return { ok: false, error: 'Incorrect email or password' };
    }

    this.startSession(user);
    return { ok: true };
  }

  logout(): void {
    this.storage.remove(this.SESSION_KEY);
    this.current.set(null);
  }

  private startSession(user: User): void {
    this.storage.set(this.SESSION_KEY, user);
    this.current.set(user);
  }
}