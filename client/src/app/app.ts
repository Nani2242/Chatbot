import { Component, signal } from '@angular/core';
import { ChatWindow } from './chat/chat-window/chat-window';



@Component({
  selector: 'app-root',
  imports: [ChatWindow],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('client');
}
