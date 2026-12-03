import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';

import { SidebarLeft } from './sidebar-left';
import { Button } from '../shared/button/button';


describe('SidebarLeft', () => {
  let component: SidebarLeft;
  let fixture: ComponentFixture<SidebarLeft>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SidebarLeft, Button],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(SidebarLeft);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('renders the Button child component to be rendered', () => {
    const buttonComponent = fixture.debugElement.query(By.directive(Button));
    expect(buttonComponent).toBeTruthy();
  });

  it('renders the Button child component with expected text', async () => {
    const buttonComponent = fixture.debugElement.query(By.directive(Button));
    expect(buttonComponent.children[0].nativeElement.textContent).toContain('New Chat');
  });


});
