import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ChartConfiguration } from 'chart.js';
import { BaseChartDirective } from 'ng2-charts';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-analytics',
  standalone: true,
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

  barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Profit by Symbol',
        data: [],
        backgroundColor: [],
      },
    ],
  };

  barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        label: 'Monthly Profit',
        data: [],
        fill: true,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.16)',
      },
    ],
  };

  lineChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Buy Profit', 'Sell Profit'],
    datasets: [
      {
        data: [],
        backgroundColor: ['#16a34a', '#1d4ed8'],
      },
    ],
  };

  pieChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.loadAnalytics();
  }

  loadAnalytics() {
    this.webService.getAnalyticsSummary().subscribe((response) => (this.summary = response));

    this.webService.getAnalyticsBySymbol().subscribe((response) => {
      this.symbolData = response || [];
      this.updateBarChart();
    });

    this.webService.getAnalyticsByMonth().subscribe((response) => {
      this.monthlyData = (response || []).sort(
        (a: any, b: any) =>
          new Date(a.year, a.month - 1).getTime() - new Date(b.year, b.month - 1).getTime()
      );
      this.updateLineChart();
    });

    this.webService.getAnalyticsByType().subscribe((response) => {
      this.typeData = response || [];
      this.updatePieChart();
    });

    this.webService.getTopTrades(10).subscribe((response) => {
      this.topTrades = (response || []).map((trade: any) => ({
        ...trade,
        id: trade.trade_id || trade._id || trade.ticket,
      }));
    });
  }

  updateBarChart() {
    const labels = this.symbolData.map((s) => s.symbol);
    const data = this.symbolData.map((s) => Number(s.total_profit || 0));
    const colors = data.map((value) => (value >= 0 ? '#16a34a' : '#dc2626'));

    this.barChartData = {
      ...this.barChartData,
      labels,
      datasets: [{ ...this.barChartData.datasets[0], data, backgroundColor: colors }],
    };
  }

  updateLineChart() {
    const labels = this.monthlyData.map((m) => this.formatMonthLabel(m.year, m.month));
    const data = this.monthlyData.map((m) => Number(m.total_profit || 0));

    this.lineChartData = {
      ...this.lineChartData,
      labels,
      datasets: [{ ...this.lineChartData.datasets[0], data }],
    };
  }

  updatePieChart() {
    const summary: Record<'buy' | 'sell', number> = { buy: 0, sell: 0 };
    if (Array.isArray(this.typeData)) {
      this.typeData.forEach((entry: any) => {
        const typeKey = (entry.type || '').toLowerCase();
        if (typeKey === 'buy' || typeKey === 'sell') {
          summary[typeKey as 'buy' | 'sell'] += Number(entry.total_profit || 0);
        }
      });
    }

    this.pieChartData = {
      ...this.pieChartData,
      datasets: [
        {
          ...this.pieChartData.datasets[0],
          data: [summary.buy, summary.sell],
        },
      ],
    };
  }

  formatMonthLabel(year: number, month: number) {
    const date = new Date(year, month - 1);
    return date.toLocaleString('default', { month: 'short', year: 'numeric' });
  }
}
