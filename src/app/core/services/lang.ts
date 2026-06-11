import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Lang } from '@models/lang';
import { switchMap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class LangService {
  private readonly _http = inject(HttpClient);
  private readonly _lang = signal<Lang>('en');
  readonly lang = computed(() => this._lang());

  readonly translations = toSignal(
    toObservable(this._lang).pipe(
      switchMap(lang =>
        this._http.get<any>(
          `/i18n/${lang}.json`
        )
      )
    ),
    { initialValue: {} }
  );

  setLang(lang: Lang) {
    if (!['en', 'es'].includes(lang)) lang = 'en';
    else this._lang.set(lang);
  }
}
