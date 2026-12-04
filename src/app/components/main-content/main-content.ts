import { Component, computed, signal } from '@angular/core';
import { Button } from '../shared/button/button';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-main-content',
  imports: [Button, FormsModule],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {
  buttonText = computed(() => (this.isProcessing() ? 'Stop' : 'Send'));
  buttonType = computed(() => (this.isProcessing() ? 'outlined' : 'filled'));
  isProcessing = signal(false);
  messageText: string = '';

  handleSendClicked() {
    this.isProcessing.set(!this.isProcessing());
  }
}
