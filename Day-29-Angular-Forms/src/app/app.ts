import { Component } from "@angular/core";
import { TemplateStudentFormComponent } from "./forms/template-student-form.component";
import { ReactiveStudentFormComponent } from "./forms/reactive-student-form.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [TemplateStudentFormComponent, ReactiveStudentFormComponent],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 16px;">
      <h1>Angular Template-Driven & Reactive Forms</h1>
      <app-template-student-form />
      <app-reactive-student-form />
    </main>
  `
})
export class App {}
