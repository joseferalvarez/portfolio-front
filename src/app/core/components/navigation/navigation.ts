import { ViewportScroller } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { lucideBackpack, lucideBoxes, lucideBriefcaseBusiness, lucideEdit, lucideHome, lucideToolCase } from "@ng-icons/lucide";
import { HlmCardImports } from "@spartan-ng/helm/card";
import { HlmIconImports } from "@spartan-ng/helm/icon";
import { HlmNavigationMenuImports } from "@spartan-ng/helm/navigation-menu";
import { HlmSeparator } from "@spartan-ng/helm/separator";
import { HlmTooltipImports } from "@spartan-ng/helm/tooltip";
import { ToggleThemeComponent } from "../toggle-theme/toggle-theme";
import { LangService } from "@services/lang";
import { LanguageSelectorComponent } from "../language-selector/language-selector";

@Component({
  selector: "jf-navigation",
  templateUrl: "./navigation.html",
  imports: [HlmNavigationMenuImports, NgIcon, HlmIconImports, HlmTooltipImports, HlmCardImports, HlmSeparator, ToggleThemeComponent, LanguageSelectorComponent],
  viewProviders: [provideIcons({ lucideHome, lucideBoxes, lucideBriefcaseBusiness, lucideToolCase, lucideBackpack, lucideEdit })]
})
export class NavigationComponent {
  private readonly vieportScroller = inject(ViewportScroller);
  private readonly _lang = inject(LangService);
  protected readonly translation = computed(() => this._lang.translations().menu)

  ngOnInit() {
    this.vieportScroller.setOffset([0, 100]);
  }

  protected goToProfile() {
    this.vieportScroller.scrollToAnchor("profile");
  }

  protected goToProjects() {
    this.vieportScroller.scrollToAnchor("projects");
  }

  protected goToExperience() {
    this.vieportScroller.scrollToAnchor("experience");
  }

  protected goToStack() {
    this.vieportScroller.scrollToAnchor("stack");
  }

  protected goToEducation() {
    this.vieportScroller.scrollToAnchor("education");
  }

  protected goToContact() {
    this.vieportScroller.scrollToAnchor("contact");
  }
}