import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderInternalComponent } from './headerInternal.component';

describe('HeaderInternalComponent', () => {
  let component: HeaderInternalComponent;
  let fixture: ComponentFixture<HeaderInternalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ HeaderInternalComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HeaderInternalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
