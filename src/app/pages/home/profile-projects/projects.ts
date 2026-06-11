import { JsonPipe, UpperCasePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { lucideExternalLink } from "@ng-icons/lucide";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";
import { HlmIcon } from "@spartan-ng/helm/icon";
import { LangService } from "@services/lang";

@Component(
  {
    selector: 'profile-projects',
    templateUrl: './projects.html',
    imports: [UpperCasePipe, HlmItemImports, NgIcon, HlmIcon],
    providers: [provideIcons({ lucideExternalLink })]
  }
)
export class ProfileProjects {
  private readonly _profile = inject(Profile);
  private readonly _lang = inject(LangService);

  protected readonly title = computed(() => this._lang.translations()?.profile?.projects_section?.title.split(' '));
  protected readonly projects = this._profile.profileProjects();
}