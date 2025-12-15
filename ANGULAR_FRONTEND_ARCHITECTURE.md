# Trade Hub - Angular Frontend Architecture Plan
## Based on Your bizFE Learning Approach

---

## Table of Contents
1. [Overview](#overview)
2. [Technology Stack](#technology-stack)
3. [Project Structure](#project-structure)
4. [Component Organization](#component-organization)
5. [Service Layer](#service-layer)
6. [Routing](#routing)
7. [Authentication Flow](#authentication-flow)
8. [Forms & Validation](#forms--validation)
9. [UI Design with Bootstrap](#ui-design-with-bootstrap)
10. [Analytics & Charts](#analytics--charts)
11. [Implementation Guide](#implementation-guide)
12. [Quick Start](#quick-start)

---

## Overview

**Application**: Trade Hub Frontend
**Framework**: Angular 20 (standalone components - like your bizFE project)
**Backend API**: Flask REST API @ http://127.0.0.1:5050
**UI Framework**: Bootstrap 5 (like bizFE)
**Styling**: LESS (like bizFE)

**Key Features**:
- User authentication (JWT-based, similar to bizFE)
- Trade management (CRUD operations with pagination)
- Trade tagging system
- Analytics dashboards with charts
- Admin dashboard

---

## Technology Stack

### Core (Same as bizFE)
- **Angular 20** with standalone components
- **TypeScript 5.9+**
- **RxJS 7+** for observables
- **Bootstrap 5.3.8** for UI
- **LESS** for styling
- **ng2-charts + Chart.js** for analytics charts

### Dependencies

```json
{
  "dependencies": {
    "@angular/common": "^20.3.0",
    "@angular/compiler": "^20.3.0",
    "@angular/core": "^20.3.0",
    "@angular/forms": "^20.3.0",
    "@angular/platform-browser": "^20.3.0",
    "@angular/router": "^20.3.0",
    "bootstrap": "^5.3.8",
    "jquery": "^3.7.1",
    "ng2-charts": "^6.0.0",
    "chart.js": "^4.4.0",
    "rxjs": "~7.8.0",
    "zone.js": "~0.15.0"
  },
  "devDependencies": {
    "@angular/build": "^20.3.9",
    "@angular/cli": "^20.3.9",
    "less": "^4.2.0",
    "typescript": "~5.9.2"
  }
}
```

**NO Material, NO NgRx, NO complex libraries** - keeping it simple like bizFE!

---

## Project Structure

Following the **bizFE pattern** with components/ and services/ folders:

```
trade-hub-frontend/
├── src/
│   ├── app/
│   │   ├── components/              # All UI components (like bizFE)
│   │   │   ├── navigation/
│   │   │   │   ├── navigation.ts
│   │   │   │   ├── navigation.html
│   │   │   │   └── navigation.less
│   │   │   ├── home/
│   │   │   │   ├── home.ts
│   │   │   │   ├── home.html
│   │   │   │   └── home.less
│   │   │   ├── login/
│   │   │   │   ├── login.ts
│   │   │   │   ├── login.html
│   │   │   │   └── login.less
│   │   │   ├── register/
│   │   │   │   ├── register.ts
│   │   │   │   ├── register.html
│   │   │   │   └── register.less
│   │   │   ├── trades/
│   │   │   │   ├── trades.ts           # List all trades
│   │   │   │   ├── trades.html
│   │   │   │   └── trades.less
│   │   │   ├── trade/
│   │   │   │   ├── trade.ts            # Single trade detail
│   │   │   │   ├── trade.html
│   │   │   │   └── trade.less
│   │   │   ├── trade-form/
│   │   │   │   ├── trade-form.ts       # Create/Edit trade
│   │   │   │   ├── trade-form.html
│   │   │   │   └── trade-form.less
│   │   │   ├── analytics/
│   │   │   │   ├── analytics.ts        # Analytics dashboard
│   │   │   │   ├── analytics.html
│   │   │   │   └── analytics.less
│   │   │   └── admin/
│   │   │       ├── admin.ts            # Admin dashboard
│   │   │       ├── admin.html
│   │   │       └── admin.less
│   │   │
│   │   ├── services/                # All services (like bizFE)
│   │   │   ├── auth.service.ts
│   │   │   ├── auth.interceptor.ts
│   │   │   ├── web-service.ts       # HTTP calls to backend
│   │   │   └── trade-data.ts        # Trade-specific logic
│   │   │
│   │   ├── app.ts                   # Root component
│   │   ├── app.html
│   │   ├── app.config.ts            # Application config
│   │   └── app.routes.ts            # Routes
│   │
│   ├── assets/                      # Static files
│   ├── public/                      # Public assets
│   ├── styles.less                  # Global styles
│   └── main.ts                      # Bootstrap app
│
├── angular.json
├── tsconfig.json
└── package.json
```

**Key Points**:
- ✅ Simple flat structure like bizFE
- ✅ Components in `components/` folder
- ✅ Services in `services/` folder
- ✅ Each component has: `.ts`, `.html`, `.less` files
- ✅ NO complex folder nesting
- ✅ NO separate "features" or "core" folders

---

## Component Organization

### All Components (Following bizFE Pattern)

Each component is a **smart component** that:
- Injects services directly (no separate container/presentational pattern)
- Makes HTTP calls through services
- Manages its own state
- Uses reactive forms

**Component Structure** (like bizFE):

```typescript
// components/login/login.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.less',
})
export class Login {
  errorMessage = '';
  loading = false;

  private formBuilder = inject(FormBuilder);

  loginForm = this.formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loginForm.invalid || this.loading) {
      return;
    }

    this.loading = true;
    const { username, password } = this.loginForm.value;

    this.authService.login(username!, password!).subscribe({
      next: (token) => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.errorMessage = 'Invalid username or password';
        this.loading = false;
      }
    });
  }
}
```

### Component List

1. **Navigation** - Top nav bar with links, user menu, logout
2. **Home** - Dashboard homepage with summary cards
3. **Login** - Login form
4. **Register** - Registration form
5. **Trades** - List all trades with pagination (like Businesses in bizFE)
6. **Trade** - Single trade detail with tags (like Business in bizFE)
7. **TradeForm** - Create/edit trade form
8. **Analytics** - Analytics dashboard with charts
9. **Admin** - Admin dashboard (admin only)

---

## Service Layer

### 1. WebService (HTTP Calls)

Following the **bizFE WebService pattern**:

```typescript
// services/web-service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WebService {
  pageSize: number = 10;

  constructor(private http: HttpClient) {}

  // Trades endpoints
  getTrades(page: number) {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/trades?pn=" + page + '&ps=' + this.pageSize
    );
  }

  getTrade(id: any) {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/trades/" + id
    );
  }

  postTrade(trade: any) {
    return this.http.post<any>(
      "http://localhost:5050/api/v1.0/trades",
      trade
    );
  }

  updateTrade(id: any, trade: any) {
    return this.http.put<any>(
      "http://localhost:5050/api/v1.0/trades/" + id,
      trade
    );
  }

  deleteTrade(id: any) {
    return this.http.delete<any>(
      "http://localhost:5050/api/v1.0/trades/" + id
    );
  }

  // Tags endpoints
  getTags(tradeId: any) {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/trades/" + tradeId + "/tags"
    );
  }

  postTag(tradeId: any, tag: any) {
    return this.http.post<any>(
      "http://localhost:5050/api/v1.0/trades/" + tradeId + "/tags",
      tag
    );
  }

  deleteTag(tradeId: any, tagId: any) {
    return this.http.delete<any>(
      "http://localhost:5050/api/v1.0/trades/" + tradeId + "/tags/" + tagId
    );
  }

  // Analytics endpoints
  getAnalyticsSummary() {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/summary"
    );
  }

  getAnalyticsBySymbol() {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/by-symbol"
    );
  }

  getAnalyticsByMonth() {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/by-month"
    );
  }

  getAnalyticsByType() {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/by-type"
    );
  }

  getTopTrades(limit: number = 10) {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/top-trades?limit=" + limit
    );
  }

  // Admin endpoint
  getAllUsersStats() {
    return this.http.get<any>(
      "http://localhost:5050/api/v1.0/analytics/admin/all-users"
    );
  }
}
```

**Key Points** (same as bizFE):
- ✅ Hardcoded API URLs
- ✅ Returns observables directly
- ✅ Uses `any` type (keeping it simple)
- ✅ No complex error handling in service
- ✅ No environment variables (yet)

### 2. AuthService (Authentication)

Following the **bizFE AuthService pattern**:

```typescript
// services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';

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
      tap((response) => {
        this.storeToken(response.token);
      }),
      map((response) => response.token)
    );
  }

  logout(): Observable<any> {
    return this.http.get(this.logoutUrl).pipe(
      tap(() => {
        this.clearToken();
      })
    );
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const payload = this.decodeToken(token);
      return payload.admin || false;
    } catch {
      return false;
    }
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  private storeToken(token: string): void {
    sessionStorage.setItem(this.tokenKey, token);
    this.authStatusSubject.next(true);
  }

  private clearToken(): void {
    sessionStorage.removeItem(this.tokenKey);
    this.authStatusSubject.next(false);
  }

  private decodeToken(token: string): any {
    const payload = token.split('.')[1];
    const decoded = atob(payload);
    return JSON.parse(decoded);
  }
}
```

**Key Points** (same as bizFE):
- ✅ Uses `sessionStorage` for token (like bizFE)
- ✅ BehaviorSubject for auth state
- ✅ Basic Auth header for login
- ✅ JWT token decoding
- ✅ Simple, straightforward methods

### 3. AuthInterceptor (Functional)

Following the **bizFE interceptor pattern**:

```typescript
// services/auth.interceptor.ts
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();

  // Skip adding token for login and register
  if (req.url.includes('/login') || req.url.includes('/register')) {
    return next(req);
  }

  if (token) {
    req = req.clone({
      setHeaders: {
        'x-access-token': token,
      },
    });
  }

  return next(req);
};
```

### 4. TradeData Service (Optional Helper)

```typescript
// services/trade-data.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TradeData {
  symbols = ['EURUSD', 'GBPUSD', 'USDJPY', 'AUDUSD', 'XAUUSD', 'BTCUSD', 'USDCAD', 'NZDUSD'];

  strategies = ['Trend Following', 'Breakout', 'Range Trading', 'Scalping', 'Swing Trading'];

  entryTypes = ['Market Order', 'Limit Order', 'Stop Order', 'Breakout Entry', 'Pullback Entry'];

  emotionalStates = ['Confident', 'Anxious', 'Calm', 'Excited', 'Disciplined', 'Patient'];

  getProfitColor(profit: number): string {
    return profit >= 0 ? '#28a745' : '#dc3545';
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  }
}
```

---

## Routing

Simple routing like **bizFE** (no lazy loading, no guards initially):

```typescript
// app.routes.ts
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Trades } from './components/trades/trades';
import { Trade } from './components/trade/trade';
import { TradeForm } from './components/trade-form/trade-form';
import { Analytics } from './components/analytics/analytics';
import { Admin } from './components/admin/admin';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'login',
    component: Login
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'trades',
    component: Trades
  },
  {
    path: 'trades/new',
    component: TradeForm
  },
  {
    path: 'trades/:id',
    component: Trade
  },
  {
    path: 'trades/:id/edit',
    component: TradeForm
  },
  {
    path: 'analytics',
    component: Analytics
  },
  {
    path: 'admin',
    component: Admin
  }
];
```

**Navigation in Templates** (like bizFE):

```html
<!-- components/navigation/navigation.html -->
<nav class="navbar navbar-expand-lg navbar-dark bg-primary fixed-top">
  <div class="container-fluid">
    <a class="navbar-brand" [routerLink]="['/']">Trade Hub</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    <div class="collapse navbar-collapse" id="navbarNav">
      <ul class="navbar-nav me-auto">
        <li class="nav-item">
          <a class="nav-link" [routerLink]="['/']">Home</a>
        </li>
        @if (authService.isAuthenticated()) {
          <li class="nav-item">
            <a class="nav-link" [routerLink]="['/trades']">Trades</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" [routerLink]="['/analytics']">Analytics</a>
          </li>
          @if (authService.isAdmin()) {
            <li class="nav-item">
              <a class="nav-link" [routerLink]="['/admin']">Admin</a>
            </li>
          }
        }
      </ul>
      <ul class="navbar-nav">
        @if (authService.isAuthenticated()) {
          <li class="nav-item">
            <button class="btn btn-outline-light" (click)="logout()">Logout</button>
          </li>
        } @else {
          <li class="nav-item">
            <a class="nav-link" [routerLink]="['/login']">Login</a>
          </li>
        }
      </ul>
    </div>
  </div>
</nav>
```

**Using Route Parameters** (like bizFE):

```typescript
// components/trade/trade.ts
import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { WebService } from '../../services/web-service';

export class Trade {
  trade: any;
  tags: any = [];

  constructor(
    private route: ActivatedRoute,
    private webService: WebService
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    this.webService.getTrade(id).subscribe((response: any) => {
      this.trade = response;
    });

    this.webService.getTags(id).subscribe((response: any) => {
      this.tags = response;
    });
  }
}
```

---

## Authentication Flow

Following the **bizFE pattern**:

### 1. Login Component

```typescript
// components/login/login.ts
export class Login {
  errorMessage = '';
  loading = false;
  private formBuilder = inject(FormBuilder);

  loginForm = this.formBuilder.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.loginForm.invalid || this.loading) {
      return;
    }

    this.loading = true;
    const { username, password } = this.loginForm.value;

    this.authService.login(username!, password!).subscribe({
      next: (token) => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.errorMessage = 'Invalid username or password';
        this.loading = false;
      }
    });
  }
}
```

```html
<!-- components/login/login.html -->
<div class="container">
  <div class="row justify-content-center">
    <div class="col-md-6 col-lg-4 login-container">
      <div class="card">
        <div class="card-body">
          <h3 class="card-title text-center mb-4">Login to Trade Hub</h3>

          @if (errorMessage) {
            <div class="alert alert-danger">{{ errorMessage }}</div>
          }

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
            <div class="mb-3">
              <label for="username" class="form-label">Username</label>
              <input
                type="text"
                id="username"
                class="form-control"
                formControlName="username"
                [ngClass]="{
                  error: loginForm.controls.username.invalid &&
                         loginForm.controls.username.touched
                }"
              />
            </div>

            <div class="mb-3">
              <label for="password" class="form-label">Password</label>
              <input
                type="password"
                id="password"
                class="form-control"
                formControlName="password"
                [ngClass]="{
                  error: loginForm.controls.password.invalid &&
                         loginForm.controls.password.touched
                }"
              />
            </div>

            <button
              class="btn btn-primary w-100"
              type="submit"
              [disabled]="loginForm.invalid || loading"
            >
              {{ loading ? 'Signing in...' : 'Sign in' }}
            </button>
          </form>

          <div class="mt-3 text-center">
            <a [routerLink]="['/register']">Don't have an account? Register</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</div>
```

```less
// components/login/login.less
.login-container {
  margin-top: 120px;
}

.error {
  border-color: #dc3545;
}
```

### 2. Navigation with Auth (like bizFE)

```typescript
// components/navigation/navigation.ts
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navigation',
  imports: [CommonModule, RouterModule],
  templateUrl: './navigation.html',
  styleUrl: './navigation.less',
})
export class Navigation {
  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error('Logout error:', err);
      }
    });
  }
}
```

---

## Forms & Validation

Following the **bizFE reactive forms pattern**:

### Trade Form Component

```typescript
// components/trade-form/trade-form.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { WebService } from '../../services/web-service';
import { TradeData } from '../../services/trade-data';

@Component({
  selector: 'app-trade-form',
  imports: [CommonModule, ReactiveFormsModule],
  providers: [TradeData],
  templateUrl: './trade-form.html',
  styleUrl: './trade-form.less',
})
export class TradeForm {
  isEditMode = false;
  tradeId: string | null = null;
  errorMessage = '';
  loading = false;

  private formBuilder = inject(FormBuilder);

  tradeForm = this.formBuilder.group({
    ticket: ['', Validators.required],
    symbol: ['', Validators.required],
    type: ['buy', Validators.required],
    lots: [0.01, [Validators.required, Validators.min(0.01)]],
    open_time: ['', Validators.required],
    close_time: ['', Validators.required],
    open_price: [0, [Validators.required, Validators.min(0)]],
    close_price: [0, [Validators.required, Validators.min(0)]],
    commission: [0, Validators.required],
    swap: [0, Validators.required],
    profit: [0, Validators.required],
    sl: [0],
    tp: [0]
  });

  constructor(
    private webService: WebService,
    public tradeData: TradeData,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.tradeId = id;
      this.loadTrade(id);
    }
  }

  loadTrade(id: string) {
    this.webService.getTrade(id).subscribe({
      next: (trade: any) => {
        this.tradeForm.patchValue(trade);
      },
      error: (err) => {
        this.errorMessage = 'Failed to load trade';
      }
    });
  }

  isInvalid(control: string) {
    return this.tradeForm.controls[control as keyof typeof this.tradeForm.controls].invalid &&
           this.tradeForm.controls[control as keyof typeof this.tradeForm.controls].touched;
  }

  onSubmit() {
    if (this.tradeForm.invalid || this.loading) {
      return;
    }

    this.loading = true;
    const trade = this.tradeForm.value;

    if (this.isEditMode && this.tradeId) {
      this.webService.updateTrade(this.tradeId, trade).subscribe({
        next: () => {
          this.router.navigate(['/trades', this.tradeId]);
        },
        error: (err) => {
          this.errorMessage = 'Failed to update trade';
          this.loading = false;
        }
      });
    } else {
      this.webService.postTrade(trade).subscribe({
        next: () => {
          this.router.navigate(['/trades']);
        },
        error: (err) => {
          this.errorMessage = 'Failed to create trade';
          this.loading = false;
        }
      });
    }
  }
}
```

**Validation Helper Methods** (like bizFE):

```typescript
isInvalid(control: string) {
  return this.tradeForm.controls[control as keyof typeof this.tradeForm.controls].invalid &&
         this.tradeForm.controls[control as keyof typeof this.tradeForm.controls].touched;
}

isUntouched() {
  return this.tradeForm.pristine;
}
```

---

## UI Design with Bootstrap

Following the **bizFE Bootstrap approach**:

### Global Styles Setup

```json
// angular.json
{
  "projects": {
    "trade-hub-frontend": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.less",
              "node_modules/bootstrap/dist/css/bootstrap.min.css"
            ],
            "scripts": [
              "node_modules/jquery/dist/jquery.min.js",
              "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
            ]
          }
        }
      },
      "schematics": {
        "@schematics/angular:component": {
          "style": "less"
        }
      },
      "inlineStyleLanguage": "less"
    }
  }
}
```

### Trades List Component (Like bizFE Businesses)

```html
<!-- components/trades/trades.html -->
<div class="container" style="margin-top: 70px">
  <div class="row mb-3">
    <div class="col-sm-12">
      <h2>My Trades</h2>
      <a [routerLink]="['/trades/new']" class="btn btn-primary">Add New Trade</a>
    </div>
  </div>

  @if (trade_list.length === 0) {
    <div class="alert alert-info">
      No trades yet. Create your first trade!
    </div>
  }

  @for(trade of trade_list; track trade._id) {
    <div class="row">
      <div class="col-sm-12">
        <div
          class="card mb-3"
          [ngClass]="trade.profit >= 0 ? 'border-success' : 'border-danger'"
          style="cursor: pointer;"
          [routerLink]="['/trades', trade._id]">
          <div class="card-header" [ngClass]="trade.profit >= 0 ? 'bg-success text-white' : 'bg-danger text-white'">
            {{ trade.symbol }} - {{ trade.type.toUpperCase() }}
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-3">
                <strong>Ticket:</strong> {{ trade.ticket }}
              </div>
              <div class="col-md-3">
                <strong>Lots:</strong> {{ trade.lots }}
              </div>
              <div class="col-md-3">
                <strong>Open:</strong> {{ trade.open_price }}
              </div>
              <div class="col-md-3">
                <strong>Profit:</strong>
                <span [ngClass]="trade.profit >= 0 ? 'text-success' : 'text-danger'">
                  {{ trade.profit >= 0 ? '+' : '' }}${{ trade.profit.toFixed(2) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  }

  <!-- Pagination -->
  <div class="row mt-3">
    <div class="col-sm-12">
      <nav>
        <ul class="pagination">
          <li class="page-item" [ngClass]="{ disabled: page === 1 }">
            <button class="page-link" (click)="previousPage()">Previous</button>
          </li>
          <li class="page-item active">
            <span class="page-link">Page {{ page }}</span>
          </li>
          <li class="page-item" [ngClass]="{ disabled: trade_list.length < pageSize }">
            <button class="page-link" (click)="nextPage()">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</div>
```

```typescript
// components/trades/trades.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-trades',
  imports: [CommonModule, RouterModule],
  providers: [WebService],
  templateUrl: './trades.html',
  styleUrl: './trades.less',
})
export class Trades {
  trade_list: any = [];
  page: number = 1;
  pageSize: number = 10;

  constructor(private webService: WebService) {}

  ngOnInit() {
    // Restore page from sessionStorage (like bizFE)
    if (sessionStorage['page']) {
      this.page = parseInt(sessionStorage['page']);
    }
    this.loadTrades();
  }

  loadTrades() {
    this.webService.getTrades(this.page).subscribe((response: any) => {
      this.trade_list = response;
    });
  }

  previousPage() {
    if (this.page > 1) {
      this.page = this.page - 1;
      sessionStorage['page'] = this.page;
      this.loadTrades();
    }
  }

  nextPage() {
    if (this.trade_list.length >= this.pageSize) {
      this.page = this.page + 1;
      sessionStorage['page'] = this.page;
      this.loadTrades();
    }
  }
}
```

### Home Dashboard

```html
<!-- components/home/home.html -->
<div class="container" style="margin-top: 70px">
  <div class="row mb-4">
    <div class="col-sm-12">
      <h1>Trade Hub Dashboard</h1>
    </div>
  </div>

  @if (authService.isAuthenticated()) {
    <div class="row">
      <div class="col-md-4">
        <div class="card text-white bg-primary mb-3">
          <div class="card-header">Total Trades</div>
          <div class="card-body">
            <h2 class="card-title">{{ summary?.total_trades || 0 }}</h2>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-white mb-3" [ngClass]="(summary?.total_profit || 0) >= 0 ? 'bg-success' : 'bg-danger'">
          <div class="card-header">Total Profit</div>
          <div class="card-body">
            <h2 class="card-title">${{ (summary?.total_profit || 0).toFixed(2) }}</h2>
          </div>
        </div>
      </div>
      <div class="col-md-4">
        <div class="card text-white bg-info mb-3">
          <div class="card-header">Win Rate</div>
          <div class="card-body">
            <h2 class="card-title">{{ (summary?.win_rate || 0).toFixed(1) }}%</h2>
          </div>
        </div>
      </div>
    </div>

    <div class="row mt-3">
      <div class="col-sm-12">
        <a [routerLink]="['/trades']" class="btn btn-primary btn-lg me-2">View All Trades</a>
        <a [routerLink]="['/trades/new']" class="btn btn-success btn-lg me-2">Add New Trade</a>
        <a [routerLink]="['/analytics']" class="btn btn-info btn-lg">View Analytics</a>
      </div>
    </div>
  } @else {
    <div class="row">
      <div class="col-sm-12">
        <div class="jumbotron">
          <h1 class="display-4">Welcome to Trade Hub!</h1>
          <p class="lead">Track and analyze your forex trades with powerful analytics.</p>
          <hr class="my-4">
          <p>Get started by logging in or creating an account.</p>
          <a [routerLink]="['/login']" class="btn btn-primary btn-lg me-2">Login</a>
          <a [routerLink]="['/register']" class="btn btn-success btn-lg">Register</a>
        </div>
      </div>
    </div>
  }
</div>
```

```typescript
// components/home/home.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterModule],
  providers: [WebService],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  summary: any;

  constructor(
    public authService: AuthService,
    private webService: WebService
  ) {}

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.webService.getAnalyticsSummary().subscribe((response: any) => {
        this.summary = response;
      });
    }
  }
}
```

---

## Analytics & Charts

Using **ng2-charts** (Chart.js wrapper for Angular):

### Install Charts

```bash
npm install ng2-charts chart.js
```

### Register Chart.js Components

```typescript
// main.ts
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);
```

### Analytics Component with Charts

```typescript
// components/analytics/analytics.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-analytics',
  imports: [CommonModule, BaseChartDirective],
  providers: [WebService],
  templateUrl: './analytics.html',
  styleUrl: './analytics.less',
})
export class Analytics {
  summary: any;
  symbolData: any[] = [];
  monthlyData: any[] = [];
  typeData: any;
  topTrades: any[] = [];

  // Bar chart for symbol performance
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{
      label: 'Profit by Symbol',
      data: [],
      backgroundColor: []
    }]
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false
  };

  // Line chart for monthly trend
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [{
      label: 'Monthly Profit',
      data: [],
      borderColor: '#007bff',
      backgroundColor: 'rgba(0, 123, 255, 0.1)',
      fill: true
    }]
  };

  public lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false
  };

  // Pie chart for buy vs sell
  public pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Buy Profit', 'Sell Profit'],
    datasets: [{
      data: [],
      backgroundColor: ['#28a745', '#007bff']
    }]
  };

  public pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false
  };

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.loadAnalytics();
  }

  loadAnalytics() {
    // Load summary
    this.webService.getAnalyticsSummary().subscribe((response: any) => {
      this.summary = response;
    });

    // Load symbol performance
    this.webService.getAnalyticsBySymbol().subscribe((response: any) => {
      this.symbolData = response;
      this.updateBarChart();
    });

    // Load monthly trend
    this.webService.getAnalyticsByMonth().subscribe((response: any) => {
      this.monthlyData = response;
      this.updateLineChart();
    });

    // Load buy vs sell
    this.webService.getAnalyticsByType().subscribe((response: any) => {
      this.typeData = response;
      this.updatePieChart();
    });

    // Load top trades
    this.webService.getTopTrades(10).subscribe((response: any) => {
      this.topTrades = response;
    });
  }

  updateBarChart() {
    this.barChartData.labels = this.symbolData.map(s => s.symbol);
    this.barChartData.datasets[0].data = this.symbolData.map(s => s.total_profit);
    this.barChartData.datasets[0].backgroundColor = this.symbolData.map(s =>
      s.total_profit >= 0 ? '#28a745' : '#dc3545'
    );
  }

  updateLineChart() {
    this.lineChartData.labels = this.monthlyData.map(m => m.month);
    this.lineChartData.datasets[0].data = this.monthlyData.map(m => m.total_profit);
  }

  updatePieChart() {
    if (this.typeData) {
      this.pieChartData.datasets[0].data = [
        this.typeData.buy?.total_profit || 0,
        this.typeData.sell?.total_profit || 0
      ];
    }
  }
}
```

```html
<!-- components/analytics/analytics.html -->
<div class="container" style="margin-top: 70px">
  <div class="row mb-4">
    <div class="col-sm-12">
      <h2>Trading Analytics</h2>
    </div>
  </div>

  <!-- Summary Cards -->
  <div class="row mb-4">
    <div class="col-md-4">
      <div class="card text-white bg-primary">
        <div class="card-body">
          <h5 class="card-title">Total Trades</h5>
          <h2>{{ summary?.total_trades || 0 }}</h2>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card text-white" [ngClass]="(summary?.total_profit || 0) >= 0 ? 'bg-success' : 'bg-danger'">
        <div class="card-body">
          <h5 class="card-title">Total Profit</h5>
          <h2>${{ (summary?.total_profit || 0).toFixed(2) }}</h2>
        </div>
      </div>
    </div>
    <div class="col-md-4">
      <div class="card text-white bg-info">
        <div class="card-body">
          <h5 class="card-title">Win Rate</h5>
          <h2>{{ (summary?.win_rate || 0).toFixed(1) }}%</h2>
        </div>
      </div>
    </div>
  </div>

  <!-- Charts -->
  <div class="row mb-4">
    <div class="col-md-6">
      <div class="card">
        <div class="card-header">Performance by Symbol</div>
        <div class="card-body">
          <div style="height: 300px;">
            <canvas baseChart
              [data]="barChartData"
              [options]="barChartOptions"
              type="bar">
            </canvas>
          </div>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card">
        <div class="card-header">Monthly Trend</div>
        <div class="card-body">
          <div style="height: 300px;">
            <canvas baseChart
              [data]="lineChartData"
              [options]="lineChartOptions"
              type="line">
            </canvas>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="row mb-4">
    <div class="col-md-6">
      <div class="card">
        <div class="card-header">Buy vs Sell Performance</div>
        <div class="card-body">
          <div style="height: 300px;">
            <canvas baseChart
              [data]="pieChartData"
              [options]="pieChartOptions"
              type="pie">
            </canvas>
          </div>
        </div>
      </div>
    </div>
    <div class="col-md-6">
      <div class="card">
        <div class="card-header">Top 10 Trades</div>
        <div class="card-body" style="max-height: 300px; overflow-y: auto;">
          <table class="table table-sm">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Ticket</th>
                <th>Profit</th>
              </tr>
            </thead>
            <tbody>
              @for(trade of topTrades; track trade._id) {
                <tr>
                  <td>{{ trade.symbol }}</td>
                  <td>{{ trade.ticket }}</td>
                  <td [ngClass]="trade.profit >= 0 ? 'text-success' : 'text-danger'">
                    ${{ trade.profit.toFixed(2) }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</div>
```

---

## Implementation Guide

### Step 1: Create Project

```bash
# Install Angular CLI
npm install -g @angular/cli

# Create project with LESS
ng new trade-hub-frontend --routing --style=less --standalone

cd trade-hub-frontend
```

### Step 2: Install Dependencies

```bash
# Install Bootstrap and jQuery
npm install bootstrap@5.3.8 jquery@3.7.1

# Install charts
npm install ng2-charts chart.js

# Install LESS (if not already)
npm install less --save-dev
```

### Step 3: Configure angular.json

```json
{
  "projects": {
    "trade-hub-frontend": {
      "architect": {
        "build": {
          "options": {
            "styles": [
              "src/styles.less",
              "node_modules/bootstrap/dist/css/bootstrap.min.css"
            ],
            "scripts": [
              "node_modules/jquery/dist/jquery.min.js",
              "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
            ]
          }
        }
      },
      "schematics": {
        "@schematics/angular:component": {
          "style": "less"
        }
      },
      "inlineStyleLanguage": "less"
    }
  }
}
```

### Step 4: Update app.config.ts

```typescript
// app.config.ts
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { routes } from './app.routes';
import { authInterceptor } from './services/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};
```

### Step 5: Register Chart.js in main.ts

```typescript
// main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

### Step 6: Create Components

```bash
# Generate all components
ng generate component components/navigation --standalone --skip-tests
ng generate component components/home --standalone --skip-tests
ng generate component components/login --standalone --skip-tests
ng generate component components/register --standalone --skip-tests
ng generate component components/trades --standalone --skip-tests
ng generate component components/trade --standalone --skip-tests
ng generate component components/trade-form --standalone --skip-tests
ng generate component components/analytics --standalone --skip-tests
ng generate component components/admin --standalone --skip-tests

# Rename files to match bizFE pattern (optional)
# Example: login.component.ts → login.ts
# Example: login.component.html → login.html
# Example: login.component.less → login.less
```

### Step 7: Create Services

```bash
# Generate services
ng generate service services/auth --skip-tests
ng generate service services/web-service --skip-tests
ng generate service services/trade-data --skip-tests

# Generate interceptor
ng generate interceptor services/auth --functional --skip-tests
```

### Step 8: Update Root Component

```typescript
// app.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from './components/navigation/navigation';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation],
  templateUrl: './app.html',
  styleUrl: './app.less',
})
export class App {}
```

```html
<!-- app.html -->
<app-navigation></app-navigation>
<router-outlet></router-outlet>
```

### Step 9: Run Development Server

```bash
ng serve
```

Visit `http://localhost:4200`

### Step 10: Build for Production

```bash
ng build --configuration production
```

---

## Quick Start

### Complete Command Sequence

```bash
# 1. Create project
ng new trade-hub-frontend --routing --style=less --standalone
cd trade-hub-frontend

# 2. Install dependencies
npm install bootstrap@5.3.8 jquery@3.7.1 ng2-charts chart.js less

# 3. Update angular.json (manually - see Step 3 above)

# 4. Generate components
ng g c components/navigation --standalone --skip-tests
ng g c components/home --standalone --skip-tests
ng g c components/login --standalone --skip-tests
ng g c components/register --standalone --skip-tests
ng g c components/trades --standalone --skip-tests
ng g c components/trade --standalone --skip-tests
ng g c components/trade-form --standalone --skip-tests
ng g c components/analytics --standalone --skip-tests
ng g c components/admin --standalone --skip-tests

# 5. Generate services
ng g s services/auth --skip-tests
ng g s services/web-service --skip-tests
ng g s services/trade-data --skip-tests
ng g interceptor services/auth --functional --skip-tests

# 6. Run development server
ng serve
```

### File Renaming (Optional - to match bizFE exactly)

If you want to match the bizFE naming convention exactly:

```bash
# For each component, rename:
# login.component.ts → login.ts
# login.component.html → login.html
# login.component.less → login.less

# Update selector in component from:
selector: 'app-login',
# To:
selector: 'app-login',

# Update imports in component from:
templateUrl: './login.component.html',
styleUrl: './login.component.less',
# To:
templateUrl: './login.html',
styleUrl: './login.less',
```

---

## Key Differences from Original Plan

### What Changed to Match Your Learning:

1. ✅ **Bootstrap 5** instead of Angular Material
2. ✅ **LESS** instead of SCSS
3. ✅ **Simple folder structure** (components/ and services/)
4. ✅ **New control flow** (@for, @if, @else)
5. ✅ **Functional interceptors**
6. ✅ **SessionStorage** for state persistence
7. ✅ **No lazy loading** (keeping it simple)
8. ✅ **No complex guards** (can add later if needed)
9. ✅ **All smart components** (no dumb/presentational separation)
10. ✅ **Hardcoded API URLs** (can move to environment later)
11. ✅ **Direct HTTP service pattern** (like WebService in bizFE)
12. ✅ **Simple pagination** with previous/next buttons
13. ✅ **Using `any` type** for simplicity (can add interfaces later)
14. ✅ **Bootstrap cards and utilities** for UI

### What Stayed the Same:

- ✅ Standalone components (Angular 20)
- ✅ Reactive forms
- ✅ JWT authentication
- ✅ BehaviorSubject for state
- ✅ HttpClient for API calls
- ✅ ng2-charts for analytics

---

## Next Steps

1. **Start with authentication**: Build Login and Register components first
2. **Add navigation**: Create the navbar with auth-aware links
3. **Build trades list**: Similar to your bizFE Businesses component
4. **Add trade detail**: Similar to your bizFE Business component
5. **Create forms**: Trade creation/editing with validation
6. **Add analytics**: Charts and statistics dashboard
7. **Polish UI**: Bootstrap styling and responsive design

**This architecture matches your learning approach and will feel familiar!**

Ready to start building? Let me know if you need any clarification on specific components or patterns!
