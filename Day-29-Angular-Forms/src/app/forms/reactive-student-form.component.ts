import { Component, inject } from "@angular/core";
import { CommonModule } from "@angular/common";
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from "@angular/forms";

function rollNumberPrefixValidator(control: AbstractControl): ValidationErrors | null {
  const val = String(control.value || "").trim();
  if (!val) return null;
  return /^STU-\d{3,}$/i.test(val) ? null : { invalidRoll: true };
}

@Component({
  selector: "app-reactive-student-form",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section style="border: 1px solid #ccc; padding: 12px;">
      <h2>Reactive Form (FormBuilder & Validators)</h2>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <div style="margin-bottom: 8px;">
          <label>Roll No (STU-101): </label>
          <input type="text" formControlName="rollNo" />
          @if (form.controls.rollNo.invalid && (form.controls.rollNo.dirty || form.controls.rollNo.touched)) {
            <span style="color: #b91c1c; margin-left: 8px;">Format must be STU- followed by 3+ digits.</span>
          }
        </div>
        <div style="margin-bottom: 8px;">
          <label>Score (0-100): </label>
          <input type="number" formControlName="score" style="width: 90px;" />
          @if (form.controls.score.invalid && (form.controls.score.dirty || form.controls.score.touched)) {
            <span style="color: #b91c1c; margin-left: 8px;">Score must be between 0 and 100.</span>
          }
        </div>
        <button type="submit" [disabled]="form.invalid">Submit Reactive Form</button>
      </form>
      @if (reactiveSummary) {
        <p style="margin-top: 8px;"><strong>Saved:</strong> {{ reactiveSummary }}</p>
      }
    </section>
  `
})
export class ReactiveStudentFormComponent {
  private readonly fb = inject(FormBuilder);

  form = this.fb.group({
    rollNo: ["", [Validators.required, rollNumberPrefixValidator]],
    score: [85, [Validators.required, Validators.min(0), Validators.max(100)]]
  });

  reactiveSummary = "";

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { rollNo, score } = this.form.value;
    this.reactiveSummary = `${rollNo} — Score: ${score}`;
    this.form.reset({ rollNo: "", score: 85 });
  }
}
