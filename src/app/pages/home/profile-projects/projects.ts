import { JsonPipe, UpperCasePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { lucideExternalLink } from "@ng-icons/lucide";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";
import { HlmIcon } from "@spartan-ng/helm/icon";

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
  protected readonly title = 'Recent Projects'.split(' ');
  protected readonly projects = this._profile.profileProjects();
}