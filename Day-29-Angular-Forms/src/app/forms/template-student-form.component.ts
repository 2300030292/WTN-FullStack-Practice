import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule, NgForm } from "@angular/forms";

@Component({
  selector: "app-template-student-form",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section style="border: 1px solid #ccc; padding: 12px; margin-bottom: 16px;">
      <h2>Template-Driven Form</h2>
      <form #tdForm="ngForm" (ngSubmit)="onSubmit(tdForm)">
        <div style="margin-bottom: 8px;">
          <label>Name: </label>
          <input
            type="text"
            name="studentName"
            [(ngModel)]="model.studentName"
            #nameCtrl="ngModel"
            required
            minlength="3"
          />
          @if (nameCtrl.invalid && (nameCtrl.dirty || nameCtrl.touched)) {
            <span style="color: #b91c1c; margin-left: 8px;">Name is required (min 3 chars).</span>
          }
        </div>
        <div style="margin-bottom: 8px;">
          <label>Email: </label>
          <input
            type="email"
            name="email"
            [(ngModel)]="model.email"
            #emailCtrl="ngModel"
            required
            email
          />
          @if (emailCtrl.invalid && (emailCtrl.dirty || emailCtrl.touched)) {
            <span style="color: #b91c1c; margin-left: 8px;">Enter a valid email.</span>
          }
        </div>
        <button type="submit" [disabled]="tdForm.invalid">Submit Template Form</button>
      </form>
      @if (submittedSummary) {
        <p style="margin-top: 8px;"><strong>Saved:</strong> {{ submittedSummary }}</p>
      }
    </section>
  `
})
export class TemplateStudentFormComponent {
  model = { studentName: "", email: "" };
  submittedSummary = "";

  onSubmit(form: NgForm): void {
    if (form.invalid) return;
    this.submittedSummary = `${this.model.studentName} (${this.model.email})`;
    form.resetForm({ studentName: "", email: "" });
  }
}
