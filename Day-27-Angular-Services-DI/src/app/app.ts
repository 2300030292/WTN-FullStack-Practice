import { Component } from "@angular/core";
import { StudentManagerComponent } from "./student-manager/student-manager.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [StudentManagerComponent],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 16px;">
      <h1>Angular Services, Dependency Injection & Lifecycle Hooks</h1>
      <app-student-manager title="Student Roster via DI" />
    </main>
  `
})
export class App {}
