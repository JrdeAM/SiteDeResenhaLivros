import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagTitleComponent } from './pag-title.component';

describe('PagTitleComponent', () => {
  let component: PagTitleComponent;
  let fixture: ComponentFixture<PagTitleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagTitleComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagTitleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
