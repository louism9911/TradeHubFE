import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class WebService {
  pageSize = 10;

  constructor(private http: HttpClient) {}

  getTrades(page: number) {
    return this.http.get<any>(
      'http://localhost:5050/api/v1.0/trades?pn=' + page + '&ps=' + this.pageSize
    );
  }

  getTrade(id: any) {
    return this.http.get<any>('http://localhost:5050/api/v1.0/trades/' + id);
  }

  postTrade(trade: any) {
    return this.http.post<any>('http://localhost:5050/api/v1.0/trades', trade);
  }

  updateTrade(id: any, trade: any) {
    return this.http.put<any>('http://localhost:5050/api/v1.0/trades/' + id, trade);
  }

  deleteTrade(id: any) {
    return this.http.delete<any>('http://localhost:5050/api/v1.0/trades/' + id);
  }

  getTags(tradeId: any) {
    return this.http.get<any>('http://localhost:5050/api/v1.0/trades/' + tradeId + '/tags');
  }

  postTag(tradeId: any, tag: any) {
    return this.http.post<any>('http://localhost:5050/api/v1.0/trades/' + tradeId + '/tags', tag);
  }

  deleteTag(tradeId: any, tagId: any) {
    return this.http.delete<any>(
      'http://localhost:5050/api/v1.0/trades/' + tradeId + '/tags/' + tagId
    );
  }

  getAnalyticsSummary() {
    return this.http.get<any>('http://localhost:5050/api/v1.0/analytics/summary');
  }

  getAnalyticsBySymbol() {
    return this.http.get<any>('http://localhost:5050/api/v1.0/analytics/by-symbol');
  }

  getAnalyticsByMonth() {
    return this.http.get<any>('http://localhost:5050/api/v1.0/analytics/by-month');
  }

  getAnalyticsByType() {
    return this.http.get<any>('http://localhost:5050/api/v1.0/analytics/by-type');
  }

  getTopTrades(limit: number = 10) {
    return this.http.get<any>(
      'http://localhost:5050/api/v1.0/analytics/top-trades?limit=' + limit
    );
  }

  getAllUsersStats() {
    return this.http.get<any>('http://localhost:5050/api/v1.0/analytics/admin/all-users');
  }
}
