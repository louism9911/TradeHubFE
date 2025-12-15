import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

interface LoginResponse {
  token: string;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly tokenKey = 'trade_hub_jwt_token';
  private readonly loginUrl = 'http://localhost:5050/api/v1.0/login';
  private readonly registerUrl = 'http://localhost:5050/api/v1.0/register';
  private readonly logoutUrl = 'http://localhost:5050/api/v1.0/logout';
  private inMemoryToken: string | null = null;

  private authStatusSubject = new BehaviorSubject<boolean>(!!this.getToken());
  authStatus$ = this.authStatusSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(username: string, password: string): Observable<any> {
    return this.http.post<any>(this.registerUrl, { username, password });
  }

  login(username: string, password: string): Observable<string> {
    const headers = new HttpHeaders({
      Authorization: 'Basic ' + btoa(`${username}:${password}`),
    });

    return this.http.get<LoginResponse>(this.loginUrl, { headers }).pipe(
      tap((response) => this.storeToken(response.token)),
      map((response) => response.token)
    );
  }

  logout(): Observable<any> {
    return this.http.get(this.logoutUrl).pipe(tap(() => this.clearToken()));
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const token = this.getToken();
    if (!token) {
      return false;
    }

    try {
      const payload = this.decodeToken(token);
      return payload.admin || false;
    } catch {
      return false;
    }
  }

  getToken(): string | null {
    if (this.hasSessionStorage()) {
      return sessionStorage.getItem(this.tokenKey);
    }
    return this.inMemoryToken;
  }

  private storeToken(token: string): void {
    if (this.hasSessionStorage()) {
      sessionStorage.setItem(this.tokenKey, token);
    } else {
      this.inMemoryToken = token;
    }
    this.authStatusSubject.next(true);
  }

  private clearToken(): void {
    if (this.hasSessionStorage()) {
      sessionStorage.removeItem(this.tokenKey);
    } else {
      this.inMemoryToken = null;
    }
    this.authStatusSubject.next(false);
  }

  private decodeToken(token: string): any {
    const payload = token.split('.')[1];
    const decoded = atob(payload);
    return JSON.parse(decoded);
  }

  private hasSessionStorage(): boolean {
    return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';
  }
}
