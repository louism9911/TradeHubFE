import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { WebService } from '../../services/web-service';
import { Admin } from './admin';

describe('Admin', () => {
  let component: Admin;
  let fixture: ComponentFixture<Admin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Admin],
      providers: [
        {
          provide: WebService,
          useValue: {
            getAllUsersStats: () => of([]),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Admin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
