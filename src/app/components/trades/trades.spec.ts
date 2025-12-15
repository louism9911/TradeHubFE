import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { WebService } from '../../services/web-service';
import { Trades } from './trades';

describe('Trades', () => {
  let component: Trades;
  let fixture: ComponentFixture<Trades>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Trades],
      providers: [
        {
          provide: WebService,
          useValue: {
            getTrades: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Trades);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
