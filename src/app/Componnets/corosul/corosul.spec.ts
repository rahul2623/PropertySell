import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Corosul } from './corosul';

describe('Corosul', () => {
  let component: Corosul;
  let fixture: ComponentFixture<Corosul>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Corosul]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Corosul);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
