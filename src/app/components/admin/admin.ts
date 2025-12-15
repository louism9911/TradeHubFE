import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule],
  providers: [WebService],
  templateUrl: './admin.html',
  styleUrl: './admin.less',
})
export class Admin {
  userStats: any[] = [];
  loading = false;
  errorMessage = '';

  constructor(private webService: WebService) {}

  ngOnInit() {
    this.loading = true;
    this.webService.getAllUsersStats().subscribe({
      next: (stats) => {
        this.userStats = stats;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Unable to load admin data.';
        this.loading = false;
      },
    });
  }
}
