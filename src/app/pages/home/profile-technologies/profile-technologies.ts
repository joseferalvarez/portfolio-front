import { JsonPipe, UpperCasePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { LangService } from "@services/lang";
import { Profile } from "@services/profile";
import { HlmBadge } from "@spartan-ng/helm/badge";
import { HlmItemImports } from "@spartan-ng/helm/item";
import { HlmTabsImports } from "@spartan-ng/helm/tabs";

@Component({
  selector: "profile-technologies",
  templateUrl: "profile-technologies.html",
  imports: [UpperCasePipe, HlmItemImports, HlmBadge, HlmTabsImports]
})
export class ProfileTechnologies {
  private readonly _profile = inject(Profile);
  private readonly _lang = inject(LangService);
  protected readonly title = computed(() => this._lang.translations()?.profile?.stack_section?.title.split(' '))
  protected readonly technologies = this._profile.profileTechnologies()

  protected readonly categories = computed(() => {
    const cats: any = { starred: [] };

    if (!this.technologies) return cats;

    for (const technology of this.technologies) {
      const catName = technology.type.toLowerCase();

      if (technology.starred) cats['starred'].push(technology);

      if (!cats[catName]) cats[catName] = [technology];
      else cats[catName].push(technology);
    }

    return cats;
  });

  protected readonly keys = computed(() => Object.keys(this.categories()));
}