import { Component } from '@angular/core';
import { ProfileSection } from './profile-section/profile-section';
import { ProfileCard } from './profile-card/profile-card';
import { ProfileProjects } from "./profile-projects/projects";
import { ProfileExperience } from "./profile-experience/profile-experience";
import { ProfileTechnologies } from "./profile-technologies/profile-technologies";
import { ProfileEducation } from "./profile-education/profile-education";
import { ProfileContact } from "./profile-contact/profile-contact";
import { NavigationComponent } from "../../core/components/navigation/navigation";

@Component({
  selector: 'app-home',
  imports: [ProfileCard, ProfileSection, ProfileProjects, ProfileExperience, ProfileTechnologies, ProfileEducation, ProfileContact, NavigationComponent],
  templateUrl: './home.html',
})
export class Home { }
