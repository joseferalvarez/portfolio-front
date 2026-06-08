import { Component } from '@angular/core';
import { ProfileSection } from './profile-section/profile-section';
import { ProfileCard } from './profile-card/profile-card';
import { ProfileProjects } from "./profile-projects/projects";
import { ProfileExperience } from "./profile-experience/profile-experience";

@Component({
  selector: 'app-home',
  imports: [ProfileCard, ProfileSection, ProfileProjects, ProfileExperience],
  templateUrl: './home.html',
})
export class Home { }
