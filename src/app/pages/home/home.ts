import { Component } from '@angular/core';
import { ProfileSection } from './profile-section/profile-section';
import { ProfileCard } from './profile-card/profile-card';

@Component({
  selector: 'app-home',
  imports: [ProfileCard, ProfileSection],
  templateUrl: './home.html',
})
export class Home { }
