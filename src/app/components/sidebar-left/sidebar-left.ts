import { Component, signal } from '@angular/core';
import { Button } from '../shared/button/button';
import { MatListModule } from '@angular/material/list';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-sidebar-left',
  imports: [Button, MatListModule, MatGridListModule],
  templateUrl: './sidebar-left.html',
  styleUrl: './sidebar-left.scss',
})
export class SidebarLeft {
  recentChats = signal([
    { id: 1, title: 'Chat 1' },
    { id: 2, title: 'Chat 2' },
    { id: 3, title: 'Chat 3' },
  ]);
}
