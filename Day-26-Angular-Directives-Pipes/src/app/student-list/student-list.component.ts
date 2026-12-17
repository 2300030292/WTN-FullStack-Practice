import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { GradePipe } from "../pipes/grade.pipe";

export interface StudentItem {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Component({
  selector: "app-student-list",
  standalone: true,
  imports: [CommonModule, GradePipe],
  template: `
    <div>
      <h3>Student Roster (&#64;Input / &#64;Output, Directives & Pipes)</h3>
      @if (students.length === 0) {
        <p>No students available.</p>
      } @else {
        <table border="1" cellPadding="8" style="border-collapse: collapse; width: 100%;">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Dept</th>
              <th>Marks</th>
              <th>Grade</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            @for (s of students; track s.id) {
              <tr [ngClass]="{ 'top-scorer': s.marks >= 90 }">
                <td>{{ s.id }}</td>
                <td>{{ s.name | uppercase }}</td>
                <td>{{ s.department }}</td>
                <td>{{ s.marks | number: "1.0-1" }}</td>
                <td>{{ s.marks | grade }}</td>
                <td>
                  <button type="button" (click)="selectStudent.emit(s)">Inspect</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </div>
  `,
  styles: [`
    .top-scorer { background-color: #eefbf3; font-weight: 600; }
  `]
})
export class StudentListComponent {
  @Input() students: StudentItem[] = [];
  @Output() selectStudent = new EventEmitter<StudentItem>();
}
