import { Component, ElementRef, afterRenderEffect, inject, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { firstValueFrom } from 'rxjs';
import { ChatApi } from '../chat-api';

interface Msg { from: 'user' | 'bot'; text: string; }

@Component({
  selector: 'app-chat-window',
  imports: [FormsModule],
  templateUrl: './chat-window.html',
  styleUrl: './chat-window.css',
})
export class ChatWindow {
  private api = inject(ChatApi);

  messages = signal<Msg[]>([{ from: 'bot', text: 'Hello! Ask me something.' }]);
  input = signal('');
  loading = signal(false);
  private list = viewChild<ElementRef<HTMLElement>>('list');

  constructor() {
    afterRenderEffect(() => {
      this.messages();
      this.loading();
      const el = this.list()?.nativeElement;
      if (el) el.scrollTop = el.scrollHeight;
    });
  }

  async send() {
    const text = this.input().trim();
    if (!text || this.loading()) return;

    this.messages.update(m => [...m, { from: 'user', text }]);
    this.input.set('');
    this.loading.set(true);

    try {
      const res = await firstValueFrom(this.api.send(text));
      this.messages.update(m => [...m, { from: 'bot', text: res.reply }]);
    } catch {
      this.messages.update(m => [...m, { from: 'bot', text: 'Something went wrong. Please try again.' }]);
    } finally {
      this.loading.set(false);
    }
  }
}