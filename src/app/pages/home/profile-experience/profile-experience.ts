import { DatePipe, UpperCasePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { LangService } from "@services/lang";
import { Profile } from "@services/profile";
import { HlmBadgeImports } from "@spartan-ng/helm/badge";
import { HlmItemImports } from "@spartan-ng/helm/item";

@Component({
  selector: 'profile-experience',
  templateUrl: './profile-experience.html',
  imports: [UpperCasePipe, HlmItemImports, DatePipe, HlmBadgeImports]
})
export class ProfileExperience {
  private readonly _profile = inject(Profile);
  private readonly _lang = inject(LangService);
  protected readonly experiences = this._profile.profileExperiences();
  protected readonly title = computed(() => this._lang.translations()?.profile?.experience_section?.title.split(' '));
  protected readonly translation = computed(() => this._lang.translations()?.profile?.experience_section);
}