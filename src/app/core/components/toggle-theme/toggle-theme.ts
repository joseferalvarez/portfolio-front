import { Component, computed, inject, signal, WritableSignal } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { HlmToggleImports } from "@spartan-ng/helm/toggle";
import { lucideMoon, lucideSun } from "@ng-icons/lucide";
import { HlmIconImports } from "@spartan-ng/helm/icon";
import { ThemeService } from "@services/theme";

@Component({
  selector: "jf-toggle-theme",
  templateUrl: "./toggle-theme.html",
  imports: [HlmToggleImports, NgIcon, HlmIconImports],
  providers: [provideIcons({ lucideSun: lucideSun, lucideMoon: lucideMoon })]
})
export class ToggleThemeComponent {
  protected _theme = inject(ThemeService);

  currentTheme = computed(() => this._theme.theme());
  toggleTheme = () => this._theme.toggleThemeClass();

  ngOnInit() {
    this._theme.syncTheme();
  }
}