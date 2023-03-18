import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { EditewarehouseDialogComponent } from './editewarehouse-dialog.component';

describe('EditewarehouseDialogComponent', () => {
  let component: EditewarehouseDialogComponent;
  let fixture: ComponentFixture<EditewarehouseDialogComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EditewarehouseDialogComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EditewarehouseDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
