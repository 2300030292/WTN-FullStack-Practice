import { Component, OnInit } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { CourseApiService, CourseItem } from "../services/course-api.service";

@Component({
  selector: "app-courses-page",
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <section>
      <h2>Courses (HttpClient + RouterLink)</h2>
      <form (ngSubmit)="onCreate()" style="margin-bottom: 12px;">
        <input type="text" [(ngModel)]="code" name="code" placeholder="Code (e.g. CS420)" required style="margin-right: 8px;" />
        <input type="text" [(ngModel)]="title" name="title" placeholder="Course title" required style="margin-right: 8px;" />
        <input type="number" [(ngModel)]="credits" name="credits" placeholder="Credits" style="width: 80px; margin-right: 8px;" />
        <button type="submit">Add Course</button>
      </form>

      <ul>
        @for (c of courses; track c.id) {
          <li style="margin-bottom: 6px;">
            <a [routerLink]="['/courses', c.id]">{{ c.code }} - {{ c.title }}</a> ({{ c.credits }} credits)
          </li>
        }
      </ul>
    </section>
  `
})
export class CoursesPageComponent implements OnInit {
  courses: CourseItem[] = [];
  code = "";
  title = "";
  credits = 3;

  constructor(private readonly courseApi: CourseApiService) {}

  ngOnInit(): void {
    this.courseApi.getCourses().subscribe((data) => {
      this.courses = data;
    });
  }

  onCreate(): void {
    if (!this.code.trim() || !this.title.trim()) return;
    this.courseApi.addCourse({
      code: this.code.trim().toUpperCase(),
      title: this.title.trim(),
      credits: Number(this.credits) || 3
    }).subscribe((created) => {
      this.courses = [...this.courses, created];
      this.code = "";
      this.title = "";
      this.credits = 3;
    });
  }
}
