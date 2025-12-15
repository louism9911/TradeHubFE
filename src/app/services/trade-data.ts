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
      currency: 'USD',
    }).format(amount);
  }
}
