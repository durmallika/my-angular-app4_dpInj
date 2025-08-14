import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RoutingggComponent } from './routinggg.component';

describe('RoutingggComponent', () => {
  let component: RoutingggComponent;
  let fixture: ComponentFixture<RoutingggComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RoutingggComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(RoutingggComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
