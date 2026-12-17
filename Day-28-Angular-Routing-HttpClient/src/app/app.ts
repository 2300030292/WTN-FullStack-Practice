import { Component } from "@angular/core";
import { RouterLink, RouterOutlet } from "@angular/router";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 16px;">
      <h1>Angular Routing & HttpClient Lab</h1>
      <nav style="margin-bottom: 12px;">
        <a routerLink="/courses">Courses</a>
      </nav>
      <router-outlet />
    </main>
  `
})
export class App {}
