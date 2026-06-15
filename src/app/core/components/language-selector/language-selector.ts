import { UpperCasePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { lucideChevronDown, lucideLanguages } from "@ng-icons/lucide";
import { LangService } from "@services/lang";
import { HlmNavigationMenuImports } from "@spartan-ng/helm/navigation-menu";
import { HlmIconImports } from "@spartan-ng/helm/icon";

@Component({
  selector: "jf-language-selector",
  templateUrl: "./language-selector.html",
  imports: [HlmNavigationMenuImports, HlmIconImports, UpperCasePipe, NgIcon, HlmIconImports],
  viewProviders: [provideIcons({ lucideChevronDown, lucideLanguages })]
})
export class LanguageSelectorComponent {
  private readonly _lang = inject(LangService);
  protected readonly currentLang = this._lang.lang();
  protected readonly languages = ["en", "es"];
}