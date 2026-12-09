import { Injectable, effect, signal } from '@angular/core';

export type UiLibrary = 'material' | 'zorro';
const STORAGE_KEY = 'ui-library';

@Injectable({ providedIn: 'root' })
export class UiLibraryService {
  readonly library = signal<UiLibrary>(this.load());

  constructor() {
    effect(() => localStorage.setItem(STORAGE_KEY, this.library()));
  }

  private load(): UiLibrary {
    return localStorage.getItem(STORAGE_KEY) === 'zorro' ? 'zorro' : 'material';
  }
}