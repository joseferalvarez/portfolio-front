import { Component, computed, inject } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { HlmToggleImports } from "@spartan-ng/helm/toggle";
import { lucideMoon, lucideSun } from "@ng-icons/lucide";
import { HlmIconImports } from "@spartan-ng/helm/icon";
import { ThemeService } from "@services/theme";
import { LangService } from "@services/lang";
import { HlmTooltipImports } from "@spartan-ng/helm/tooltip";

@Component({
  selector: "jf-toggle-theme",
  templateUrl: "./toggle-theme.html",
  imports: [HlmToggleImports, NgIcon, HlmIconImports, HlmTooltipImports],
  providers: [provideIcons({ lucideSun: lucideSun, lucideMoon: lucideMoon })]
})
export class ToggleThemeComponent {
  private readonly _lang = inject(LangService);
  protected _theme = inject(ThemeService);

  currentTheme = computed(() => this._theme.theme());
  toggleTheme = () => this._theme.toggleThemeClass();

  protected readonly translation = computed(() => {
    if (this._theme.theme() === 'dark') return this._lang.translations()?.menu?.light;
    return this._lang.translations()?.menu?.dark;
  });

  ngOnInit() {
    this._theme.syncTheme();
  }
}