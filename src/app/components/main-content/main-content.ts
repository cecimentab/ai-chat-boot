import { Component, signal } from '@angular/core';
import { Button } from '../shared/button/button';
@Component({
  selector: 'app-main-content',
  imports: [ Button ],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {
  buttonText = 'Send';
  isProcessing = signal(false);

  handleSendClicked() {
    this.isProcessing.set(true);
    this.buttonText = 'Stop';
  }
}
