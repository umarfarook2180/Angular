import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Flag } from '../../models/flag.model';

const createFlagId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const nextUpdatedAt = (current: Date): Date => {
  const now = Date.now();
  const nextTime = now <= current.getTime() ? current.getTime() + 1 : now;
  return new Date(nextTime);
};

@Injectable({
  providedIn: 'root'
})
export class FeatureFlagService {

  private flagsSubject = new BehaviorSubject<Flag[]>([
    {
      id: createFlagId(),
      name: 'new-navigation',
      description: 'Enable the new experimental navbar',
      enabled: false,
      updatedAt: new Date()
    }
  ]);

  flags$ = this.flagsSubject.asObservable();

  getFlags() {
    return this.flagsSubject.value;
  }

  toggleFlag(id: string) {
    const updated = this.getFlags().map(flag =>
      flag.id === id
        ? { ...flag, enabled: !flag.enabled, updatedAt: nextUpdatedAt(flag.updatedAt) }
        : flag
    );

    this.flagsSubject.next(updated);
  }

  addFlag(name: string, description: string) {
    const exists = this.getFlags().some(f => f.name === name);
    if (exists) throw new Error('Duplicate flag name');

    const newFlag: Flag = {
      id: createFlagId(),
      name,
      description,
      enabled: false,
      updatedAt: new Date()
    };

    this.flagsSubject.next([...this.getFlags(), newFlag]);
  }
}
