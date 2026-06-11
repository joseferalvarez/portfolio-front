import { Component, computed, inject } from '@angular/core';
import { Profile } from '@services/profile';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmItemImports } from '@spartan-ng/helm/item';
import { LangService } from '@services/lang';

@Component({
  selector: 'profile-card',
  templateUrl: './profile-card.html',
  imports: [HlmCardImports, HlmButtonImports, HlmItemImports],
})
export class ProfileCard {
  private readonly _lang = inject(LangService);
  private readonly _profileCard = inject(Profile);
  protected readonly profile = computed(() => this._profileCard.profileCard());

  public translation = computed(() => this._lang.translations()?.profile?.card);
}
