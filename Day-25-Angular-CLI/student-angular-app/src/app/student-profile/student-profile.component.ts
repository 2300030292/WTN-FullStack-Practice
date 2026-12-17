import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-student-profile",
  standalone: true,
  imports: [FormsModule],
  template: `
    <section style="border: 1px solid #ccc; padding: 12px; margin-top: 12px;">
      <h2>Student Data Binding (ngModel)</h2>
      <div style="margin-bottom: 8px;">
        <label>Student Name: </label>
        <input type="text" [(ngModel)]="studentName" placeholder="Enter name" />
      </div>
      <div style="margin-bottom: 8px;">
        <label>Department: </label>
        <select [(ngModel)]="department">
          <option value="CSE">CSE</option>
          <option value="ECE">ECE</option>
          <option value="IT">IT</option>
          <option value="EEE">EEE</option>
        </select>
      </div>
      <p><strong>Live Preview:</strong> {{ studentName || "Unnamed Student" }} ({{ department }})</p>
    </section>
  `
})
export class StudentProfileComponent {
  studentName = "Kalyanam Narendra";
  department = "CSE";
}
