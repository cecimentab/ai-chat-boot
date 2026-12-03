import { Component, signal } from '@angular/core';
import { MatGridListModule } from '@angular/material/grid-list';
import {SidebarRight} from './components/sidebar-right/sidebar-right';
import {SidebarLeft} from './components/sidebar-left/sidebar-left';
import {MainContent} from './components/main-content/main-content';
@Component({
  selector: 'app-root',
  imports: [MatGridListModule, SidebarLeft, SidebarRight, MainContent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('ai-chat-box');
}
