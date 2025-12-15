import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [WebService],
  templateUrl: './home.html',
  styleUrl: './home.less',
})
export class Home {
  summary: any;

  constructor(public authService: AuthService, private webService: WebService) {}

  ngOnInit() {
    if (this.authService.isAuthenticated()) {
      this.webService.getAnalyticsSummary().subscribe({
        next: (response) => (this.summary = response),
        error: () => (this.summary = null),
      });
    }
  }
}
