import { DatePipe, UpperCasePipe } from "@angular/common";
import { Component, computed, inject } from "@angular/core";
import { LangService } from "@services/lang";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";

@Component({
  selector: "profile-education",
  templateUrl: "./profile-education.html",
  imports: [HlmItemImports, DatePipe, UpperCasePipe]
})
export class ProfileEducation {
  private readonly _profile = inject(Profile);
  private readonly _lang = inject(LangService);
  protected readonly title = computed(() => this._lang.translations()?.profile?.education_section?.title.split(' '));
  protected readonly educations = this._profile.profileEducations()
}