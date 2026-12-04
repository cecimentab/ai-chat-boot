import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HarnessLoader } from '@angular/cdk/testing';
import { TestbedHarnessEnvironment } from '@angular/cdk/testing/testbed';
import { provideZonelessChangeDetection } from '@angular/core';

import { Button } from './button';
import { MatButtonHarness } from '@angular/material/button/testing';
import { MatIconHarness } from '@angular/material/icon/testing';

let loader: HarnessLoader;

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    loader = TestbedHarnessEnvironment.loader(fixture);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render expected button', async () => {
    const newChatButton = await loader.getHarness(MatButtonHarness);
    expect(newChatButton).toBeTruthy();
  });

  it('should render expected input text', async () => {
    const button = await loader.getHarness(MatButtonHarness);
    expect(await button.getText()).toBe('Send');

    fixture.componentRef.setInput('text', 'Send');
    await fixture.whenStable();

    expect(await button.getText()).toBe('Send');
  });

  it('should not render without icon initially', async () => {
    const icons = await loader.getAllHarnesses(MatIconHarness);
    expect(icons.length).toBe(0);
  });

  it('should render expected icon when processing', async () => {
    fixture.componentRef.setInput('isProcessing', true);
    await fixture.whenStable();

    const icon = await loader.getHarness(MatIconHarness);
    expect(await icon.getName()).toBe('stop');
  });

  it('should render expected icon when icon name is provided', async () => {
    fixture.componentRef.setInput('iconName', 'add');
    await fixture.whenStable();

    const icon = await loader.getHarness(MatIconHarness);
    expect(await icon.getName()).toBe('add');
  });

  it('should emit handleClick and change type when clicked', async () => {
    const button = await loader.getHarness(MatButtonHarness);
    spyOn(component.handleClick, 'emit');
    await button.click();
    expect(component.handleClick.emit).toHaveBeenCalled();

  });
});
