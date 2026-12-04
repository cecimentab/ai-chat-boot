import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideZonelessChangeDetection } from '@angular/core';

import { SidebarRight } from './sidebar-right';

describe('SidebarRight', () => {
  let component: SidebarRight;
  let fixture: ComponentFixture<SidebarRight>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarRight],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarRight);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
