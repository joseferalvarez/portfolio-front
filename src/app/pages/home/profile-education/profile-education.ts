import { DatePipe, UpperCasePipe } from "@angular/common";
import { Component, inject } from "@angular/core";
import { Profile } from "@services/profile";
import { HlmItemImports } from "@spartan-ng/helm/item";

@Component({
  selector: "profile-education",
  templateUrl: "./profile-education.html",
  imports: [HlmItemImports, DatePipe, UpperCasePipe]
})
export class ProfileEducation {
  private readonly _profile = inject(Profile);
  protected readonly title = 'Related Education'.split(' ')
  protected readonly educations = this._profile.profileEducations()
}