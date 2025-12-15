import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { WebService } from '../../services/web-service';
import { TradeForm } from './trade-form';

describe('TradeForm', () => {
  let component: TradeForm;
  let fixture: ComponentFixture<TradeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TradeForm],
      providers: [
        provideRouter([]),
        {
          provide: WebService,
          useValue: {
            getTrade: () => of({}),
            postTrade: () => of({}),
            updateTrade: () => of({}),
          },
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: convertToParamMap({}) },
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TradeForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
