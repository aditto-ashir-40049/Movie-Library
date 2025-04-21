import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovieItemDetailComponent } from './movie-item-detail.component';

describe('MovieItemDetailComponent', () => {
  let component: MovieItemDetailComponent;
  let fixture: ComponentFixture<MovieItemDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovieItemDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovieItemDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
