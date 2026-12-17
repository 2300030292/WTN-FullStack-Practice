import { Component } from "@angular/core";
import { StudentItem, StudentListComponent } from "./student-list/student-list.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [StudentListComponent],
  template: `
    <main style="font-family: Arial, sans-serif; padding: 16px;">
      <h1>Angular Directives, Pipes & Component Communication</h1>
      <app-student-list [students]="students" (selectStudent)="onSelect($event)" />
      @if (selected) {
        <p style="margin-top: 12px;">
          <strong>Selected:</strong> {{ selected.name }} ({{ selected.department }}) — Marks: {{ selected.marks }}
        </p>
      }
    </main>
  `
})
export class App {
  students: StudentItem[] = [
    { id: 101, name: "Aarav Rao", department: "CSE", marks: 93 },
    { id: 102, name: "Diya Nair", department: "ECE", marks: 84 },
    { id: 103, name: "Karthik Reddy", department: "IT", marks: 72 }
  ];
  selected: StudentItem | null = null;

  onSelect(student: StudentItem): void {
    this.selected = student;
  }
}
