import { ComponentFixture, TestBed } from '@angular/core/testing';

import {modifierclientComponent} from './modifier-client.component';

describe('modifierclientComponent', () => {
  let component: modifierclientComponent;
  let fixture: ComponentFixture<modifierclientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ modifierclientComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(modifierclientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
