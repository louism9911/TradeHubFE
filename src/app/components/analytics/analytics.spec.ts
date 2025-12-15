import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { WebService } from '../../services/web-service';
import { Analytics } from './analytics';

describe('Analytics', () => {
  let component: Analytics;
  let fixture: ComponentFixture<Analytics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Analytics],
      providers: [
        {
          provide: WebService,
          useValue: {
            getAnalyticsSummary: () => of({}),
            getAnalyticsBySymbol: () => of([]),
            getAnalyticsByMonth: () => of([]),
            getAnalyticsByType: () => of({}),
            getTopTrades: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Analytics);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
