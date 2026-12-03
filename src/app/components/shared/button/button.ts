import { Component, EventEmitter, model, Output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
@Component({
  selector: 'app-button',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './button.html',
  styleUrl: './button.scss',
})
export class Button {
  type = model<'outlined' | 'filled'>('filled');
  text = model<string>('Basic');
  isProcessing = model(false);
  iconName = model<string | null>(null);

  @Output() handleClick = new EventEmitter<void>();

  buttonClicked(event: Event) {
    this.handleClick.emit();
    this.type.set('outlined');
  }
}
