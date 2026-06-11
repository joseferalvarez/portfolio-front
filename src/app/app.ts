import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HlmButtonImports } from "@spartan-ng/helm/button";
import { HlmToaster } from "@spartan-ng/helm/sonner";

@Component({
  selector: 'app-root',
  imports: [HlmButtonImports, RouterOutlet, HlmToaster],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portfolio');
}
