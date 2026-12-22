import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface ChatResponse { reply: string; }

@Injectable({ providedIn: 'root' })
export class ChatApi {
  private http = inject(HttpClient);
  private baseUrl = 'http://localhost:5067';

  send(message: string) {
    return this.http.post<ChatResponse>(`${this.baseUrl}/api/chat`, { message });
  }
}