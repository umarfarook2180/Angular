import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface Session {
  id: string;
  title: string;
  date: string;
  price: number;
  remainingSeats: number;
}

@Injectable({ providedIn: 'root' })
export class SessionService {

  private sessions: Session[] = [
    {
      id: 's1',
      title: 'AI & Future Tech',
      date: '2025-05-20',
      price: 199,
      remainingSeats: 5
    },
    {
      id: 's2',
      title: 'Cloud Native Architecture',
      date: '2025-05-21',
      price: 149,
      remainingSeats: 0
    },
    {
      id: 's3',
      title: 'Cyber Security Trends',
      date: '2025-05-22',
      price: 179,
      remainingSeats: 8
    }
  ];

  getSessions(): Observable<Session[]> {
    return of(this.sessions).pipe(delay(500));
  }

  checkSeats(sessionId: string): Observable<boolean> {
    const session = this.sessions.find(s => s.id === sessionId);
    return of((session?.remainingSeats ?? 0) > 0).pipe(delay(800));
  }
}