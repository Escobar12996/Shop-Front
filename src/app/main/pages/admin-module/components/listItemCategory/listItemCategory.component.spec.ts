import { ComponentFixture, TestBed } from '@angular/core/testing';
import { listItemComponent } from './listItem.component';

describe('listItemComponent', () => {
  let component: listItemComponent;
  let fixture: ComponentFixture<listItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ listItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(listItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
