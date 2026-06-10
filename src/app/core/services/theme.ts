import { isPlatformBrowser } from '@angular/common';
import { Injectable, inject, PLATFORM_ID, RendererFactory2, DOCUMENT, signal } from '@angular/core';
import { Theme } from '@models/theme';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly _platformId = inject(PLATFORM_ID);
  private readonly _renderer = inject(RendererFactory2).createRenderer(null, null);
  private readonly _document = inject(DOCUMENT);

  theme = signal<Theme>('light');

  syncTheme() {
    if (!isPlatformBrowser(this._platformId)) return;
    this.theme.set(localStorage.getItem('theme') as Theme || 'light');
  }

  toggleThemeClass() {
    if (!isPlatformBrowser(this._platformId)) return;

    if (this.theme() === 'light') {
      this.theme.set('dark');
      this._renderer.addClass(this._document.documentElement, 'dark');
      localStorage.setItem('theme', 'dark');
    } else {
      this.theme.set('light');
      this._renderer.removeClass(this._document.documentElement, 'dark');
      localStorage.setItem('theme', 'light');
    }
  }
}
