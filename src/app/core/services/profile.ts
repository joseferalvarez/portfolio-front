import { Injectable, inject, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '@env/environment';
import { LangService } from '@services/lang';
import { toSignal } from '@angular/core/rxjs-interop';
import { IProfileCard, IProfileSection, IProfileProject, IProfileExperience, IProfileTechnology, IProfileEducation } from '../models/profile';

@Injectable({
  providedIn: 'root',
})
export class Profile {
  private readonly _lang = inject(LangService);
  private readonly _http = inject(HttpClient);
  private readonly apiUrl = environment.apiUrl;
  private readonly profileId = environment.profileId;
  private readonly lang = computed(() => this._lang.lang());

  readonly profileCard = toSignal(
    this._http.get<IProfileCard>(
      `${this.apiUrl}/api/v1/home/card/${this.lang()}/${this.profileId}`,
    ),
    { initialValue: null },
  );

  readonly profileSection = toSignal(
    this._http.get<IProfileSection>(
      `${this.apiUrl}/api/v1/home/section/profile/${this.lang()}/${this.profileId}`,
    ),
    { initialValue: null },
  );

  readonly profileProjects = toSignal(
    this._http.get<IProfileProject[]>(
      `${this.apiUrl}/api/v1/home/section/projects/${this.lang()}/${this.profileId}`,
    ),
    { initialValue: null },
  );

  readonly profileExperiences = toSignal(
    this._http.get<IProfileExperience[]>(
      `${this.apiUrl}/api/v1/home/section/experience/${this.lang()}/${this.profileId}`,
    )
  )

  readonly profileTechnologies = toSignal(
    this._http.get<IProfileTechnology[]>(
      `${this.apiUrl}/api/v1/home/section/technologies/${this.profileId}`,
    )
  )

  readonly profileEducations = toSignal(
    this._http.get<IProfileEducation[]>(
      `${this.apiUrl}/api/v1/home/section/education/${this.lang()}/${this.profileId}`,
    ),
    { initialValue: null },
  );
}
