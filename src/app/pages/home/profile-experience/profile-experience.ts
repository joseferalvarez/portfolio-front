import { DatePipe, UpperCasePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { LangService } from "@services/lang";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";

@Component({
  selector: 'profile-experience',
  templateUrl: './profile-experience.html',
  imports: [UpperCasePipe, HlmItemImports, DatePipe]
})
export class ProfileExperience {
  private readonly _profile = inject(Profile);
  private readonly _lang = inject(LangService);
  protected readonly experiences = this._profile.profileExperiences();
  protected readonly title = computed(() => this._lang.translations()?.profile?.experience_section?.title.split(' '));
}