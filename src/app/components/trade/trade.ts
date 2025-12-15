import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TradeData } from '../../services/trade-data';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-trade',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  providers: [WebService],
  templateUrl: './trade.html',
  styleUrl: './trade.less',
})
export class Trade {
  trade: any;
  tags: any[] = [];
  newTag = {
    strategy: '',
    entry_type: '',
    emotional_state: '',
    notes: '',
  };
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private webService: WebService,
    public tradeData: TradeData
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadTrade(id);
      this.loadTags(id);
    }
  }

  loadTrade(id: string) {
    this.webService.getTrade(id).subscribe({
      next: (response) => {
        this.trade = response;
        this.errorMessage = '';
      },
      error: () => (this.errorMessage = 'Unable to load trade details.'),
    });
  }

  loadTags(id: string) {
    this.webService.getTags(id).subscribe({
      next: (response) => {
        const list = Array.isArray(response) ? response : [];
        this.tags = list.map((tag: any) => ({
          ...tag,
          _id: tag._id || tag.tag_id || tag.id,
        }));
      },
      error: () => {
        this.tags = [];
      },
    });
  }

  addTag() {
    if (!this.trade?._id) {
      return;
    }

    const payload = {
      strategy: this.newTag.strategy?.trim() || '',
      entry_type: this.newTag.entry_type?.trim() || '',
      emotional_state: this.newTag.emotional_state?.trim() || '',
      notes: this.newTag.notes?.trim() || '',
    };

    const hasValue = Object.values(payload).some((value) => value);
    if (!hasValue) {
      return;
    }

    const id = this.trade._id;
    this.webService.postTag(id, payload).subscribe({
      next: () => {
        this.resetTagForm();
        this.loadTags(id);
      },
    });
  }

  deleteTag(tag: any) {
    if (!this.trade?._id || !tag?._id) {
      return;
    }

    this.webService.deleteTag(this.trade._id, tag._id).subscribe({
      next: () => this.loadTags(this.trade._id),
    });
  }

  deleteTrade() {
    if (!this.trade?._id) {
      return;
    }

    const confirmed =
      typeof window === 'undefined' ? true : window.confirm('Delete this trade permanently?');

    if (!confirmed) {
      return;
    }

    this.webService.deleteTrade(this.trade._id).subscribe({
      next: () => this.router.navigate(['/trades']),
      error: () => (this.errorMessage = 'Unable to delete this trade.'),
    });
  }

  resetTagForm() {
    this.newTag = {
      strategy: '',
      entry_type: '',
      emotional_state: '',
      notes: '',
    };
  }

}
