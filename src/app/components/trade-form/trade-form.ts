import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TradeData } from '../../services/trade-data';
import { WebService } from '../../services/web-service';

@Component({
  selector: 'app-trade-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  providers: [WebService],
  templateUrl: './trade-form.html',
  styleUrl: './trade-form.less',
})
export class TradeForm {
  private formBuilder = inject(FormBuilder);
  tradeForm = this.formBuilder.group({
    symbol: ['', Validators.required],
    type: ['buy', Validators.required],
    lots: [1, Validators.required],
    entry_type: ['', Validators.required],
    open_price: ['', Validators.required],
    close_price: ['', Validators.required],
    profit: [0, Validators.required],
    emotional_state: ['', Validators.required],
    strategy: ['', Validators.required],
    notes: [''],
  });

  isEditMode = false;
  tradeId: string | null = null;
  loading = false;
  successMessage = '';
  errorMessage = '';

  constructor(
    private webService: WebService,
    private router: Router,
    private route: ActivatedRoute,
    public tradeData: TradeData
  ) {}

  ngOnInit() {
    this.tradeId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.tradeId;

    if (this.isEditMode && this.tradeId) {
      this.webService.getTrade(this.tradeId).subscribe({
        next: (trade) => this.tradeForm.patchValue(trade),
        error: () => (this.errorMessage = 'Unable to load trade'),
      });
    }
  }

  onSubmit() {
    if (this.tradeForm.invalid || this.loading) {
      this.tradeForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    const payload = this.tradeForm.value;

    const request = this.isEditMode && this.tradeId
      ? this.webService.updateTrade(this.tradeId, payload)
      : this.webService.postTrade(payload);

    request.subscribe({
      next: () => {
        this.successMessage = 'Trade saved successfully!';
        this.loading = false;
        setTimeout(() => this.router.navigate(['/trades']), 1200);
      },
      error: () => {
        this.errorMessage = 'Unable to save trade.';
        this.loading = false;
      },
    });
  }
}
