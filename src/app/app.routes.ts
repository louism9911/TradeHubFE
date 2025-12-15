import { Routes } from '@angular/router';
import { Admin } from './components/admin/admin';
import { Analytics } from './components/analytics/analytics';
import { Home } from './components/home/home';
import { Login } from './components/login/login';
import { Register } from './components/register/register';
import { Trade } from './components/trade/trade';
import { TradeForm } from './components/trade-form/trade-form';
import { Trades } from './components/trades/trades';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'trades',
    component: Trades,
  },
  {
    path: 'trades/new',
    component: TradeForm,
  },
  {
    path: 'trades/:id',
    component: Trade,
  },
  {
    path: 'trades/:id/edit',
    component: TradeForm,
  },
  {
    path: 'analytics',
    component: Analytics,
  },
  {
    path: 'admin',
    component: Admin,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
