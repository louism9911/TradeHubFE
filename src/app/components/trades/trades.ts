import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-trades',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [WebService],
  templateUrl: './trades.html',
  styleUrl: './trades.less',
})
export class Trades {
  trade_list: any[] = [];
  page = 1;
  pageSize = 10;
  loading = false;
  errorMessage = '';

  constructor(private webService: WebService) {}

  ngOnInit() {
    if (this.hasSessionStorage() && sessionStorage['page']) {
      this.page = parseInt(sessionStorage['page'], 10);
    }
    this.loadTrades();
  }

  loadTrades() {
    this.loading = true;
    this.webService.getTrades(this.page).subscribe({
      next: (response: any) => {
        this.trade_list = response;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load trades.';
        this.loading = false;
      },
    });
  }

  previousPage() {
    if (this.page > 1) {
      this.page = this.page - 1;
      this.persistPage();
      this.loadTrades();
    }
  }

  nextPage() {
    if (this.trade_list.length >= this.pageSize) {
      this.page = this.page + 1;
      this.persistPage();
      this.loadTrades();
    }
  }

  private persistPage() {
    if (this.hasSessionStorage()) {
      sessionStorage['page'] = this.page;
    }
  }

  private hasSessionStorage() {
    return typeof window !== 'undefined' && typeof window.sessionStorage !== 'undefined';
  }
}
