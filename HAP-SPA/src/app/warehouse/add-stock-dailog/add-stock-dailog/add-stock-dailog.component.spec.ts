import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AddStockDailogComponent } from './add-stock-dailog.component';

describe('AddStockDailogComponent', () => {
  let component: AddStockDailogComponent;
  let fixture: ComponentFixture<AddStockDailogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AddStockDailogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AddStockDailogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
