import { Component, Input, OnChanges, OnDestroy, OnInit, SimpleChanges } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Subscription } from "rxjs";
import { StudentRecord, StudentService } from "../services/student.service";

@Component({
  selector: "app-student-manager",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section style="border: 1px solid #ccc; padding: 12px; margin-top: 12px;">
      <h2>{{ title }}</h2>
      <p><strong>Lifecycle Log:</strong> {{ lastHook }}</p>

      <form (ngSubmit)="onAdd()" style="margin-bottom: 12px;">
        <input type="text" [(ngModel)]="name" name="name" placeholder="Student name" required style="margin-right: 8px;" />
        <select [(ngModel)]="department" name="department" style="margin-right: 8px;">
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
        </select>
        <input type="number" [(ngModel)]="marks" name="marks" placeholder="Marks" style="width: 85px; margin-right: 8px;" />
        <button type="submit">Add</button>
      </form>

      <table border="1" cellPadding="8" style="border-collapse: collapse; width: 100%;">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Marks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          @for (s of students; track s.id) {
            <tr>
              <td>{{ s.id }}</td>
              <td>{{ s.name }}</td>
              <td>{{ s.department }}</td>
              <td>{{ s.marks }}</td>
              <td><button type="button" (click)="studentService.removeStudent(s.id)">Remove</button></td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `
})
export class StudentManagerComponent implements OnInit, OnChanges, OnDestroy {
  @Input() title = "Student Service & Lifecycle Manager";
  students: StudentRecord[] = [];
  name = "";
  department = "CSE";
  marks: number | null = 88;
  lastHook = "Constructed";
  private sub?: Subscription;

  constructor(public readonly studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes["title"]) {
      this.lastHook = `ngOnChanges -> title: "${this.title}"`;
    }
  }

  ngOnInit(): void {
    this.lastHook = "ngOnInit -> subscribed to StudentService";
    this.sub = this.studentService.students$.subscribe((list) => {
      this.students = list;
    });
  }

  onAdd(): void {
    if (!this.name.trim() || this.marks === null) return;
    this.studentService.addStudent(this.name, this.department, Number(this.marks));
    this.name = "";
    this.marks = 85;
    this.lastHook = "Added student via StudentService";
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}
