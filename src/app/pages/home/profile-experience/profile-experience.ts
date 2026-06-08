import { DatePipe, JsonPipe, UpperCasePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";

@Component({
  selector: 'profile-experience',
  templateUrl: './profile-experience.html',
  imports: [JsonPipe, UpperCasePipe, HlmItemImports, DatePipe]
})
export class ProfileExperience {
  private readonly _profile = inject(Profile);
  protected readonly title = 'Professional Experience'.split(' ');
  protected readonly experiences = this._profile.profileExperiences();
}