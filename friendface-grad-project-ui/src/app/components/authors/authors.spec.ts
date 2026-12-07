import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Authors } from './authors';

describe('Authors', () => {
  let component: Authors;
  let fixture: ComponentFixture<Authors>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Authors],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Authors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
