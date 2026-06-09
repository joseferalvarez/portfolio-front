import { Component } from "@angular/core";
import { NgIcon, provideIcons } from "@ng-icons/core";
import { lucideBackpack, lucideBoxes, lucideBriefcaseBusiness, lucideEdit, lucideHome, lucideToolCase } from "@ng-icons/lucide";
import { HlmIconImports } from "@spartan-ng/helm/icon";
import { HlmNavigationMenuImports } from "@spartan-ng/helm/navigation-menu";

@Component({
  selector: "jf-navigation",
  templateUrl: "./navigation.html",
  imports: [HlmNavigationMenuImports, NgIcon, HlmIconImports],
  viewProviders: [provideIcons({ lucideHome, lucideBoxes, lucideBriefcaseBusiness, lucideToolCase, lucideBackpack, lucideEdit })]
})
export class NavigationComponent { }