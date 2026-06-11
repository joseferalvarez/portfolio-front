import { UpperCasePipe } from '@angular/common';
import { Component, inject, computed } from '@angular/core';
import { Profile } from '@services/profile';
import { hlmLead } from '@spartan-ng/helm/typography';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideBriefcaseBusiness, lucideArrowRight, lucideBoxes } from '@ng-icons/lucide';
import { HlmIcon } from '@spartan-ng/helm/icon';
import { LangService } from '@services/lang';

@Component({
  selector: 'profile-section',
  imports: [UpperCasePipe, HlmItemImports, NgIcon, HlmIcon, UpperCasePipe],
  templateUrl: './profile-section.html',
  providers: [provideIcons({ lucideBriefcaseBusiness, lucideArrowRight, lucideBoxes })],
})
export class ProfileSection {
  protected readonly _profile = inject(Profile);
  protected readonly _lang = inject(LangService);
  protected readonly hlmLead = hlmLead;

  protected readonly translation = computed(() => this._lang.translations().profile.profile_section);

  protected readonly position = computed(() => {
    if (!this._profile.profileSection()) return 'Software Engineer'.split(' ');
    return this._profile.profileSection()?.position.split(' ');
  });
  protected readonly description = computed(() => {
    if (!this._profile.profileSection()) return [];
    return this._profile.profileSection()?.description.split('\n');
  });
  protected readonly socialAccounts = computed(() => {
    if (!this._profile.profileSection()) return [];
    return this._profile.profileSection()?.social_accounts;
  });
}
