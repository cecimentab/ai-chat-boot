import { Component, signal } from '@angular/core';
import { Button } from '../shared/button/button';
import {FormsModule} from '@angular/forms';
@Component({
  selector: 'app-main-content',
  imports: [ Button,FormsModule ],
  templateUrl: './main-content.html',
  styleUrl: './main-content.scss',
})
export class MainContent {
  buttonText = 'Send';
  isProcessing = signal(false);
  messageText: string = '';

  handleSendClicked() {
    this.isProcessing.set(true);
    this.buttonText = 'Stop';
  }
}
