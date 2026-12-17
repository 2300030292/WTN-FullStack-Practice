import { Component } from "@angular/core";
import { StudentProfileComponent } from "./student-profile/student-profile.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [StudentProfileComponent],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 16px;">
      <h1>Angular CLI & Data Binding Lab</h1>
      <app-student-profile />
    </main>
  `
})
export class App {}
