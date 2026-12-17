import { Component, OnInit } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { CourseApiService, CourseItem } from "../services/course-api.service";

@Component({
  selector: "app-course-detail-page",
  standalone: true,
  imports: [RouterLink],
  template: `
    <section>
      <h2>Course Detail</h2>
      @if (course) {
        <p><strong>ID:</strong> {{ course.id }}</p>
        <p><strong>Code:</strong> {{ course.code }}</p>
        <p><strong>Title:</strong> {{ course.title }}</p>
        <p><strong>Credits:</strong> {{ course.credits }}</p>
      } @else {
        <p>Course not found.</p>
      }
      <p><a routerLink="/courses">Back to Courses</a></p>
    </section>
  `
})
export class CourseDetailPageComponent implements OnInit {
  course?: CourseItem;

  constructor(
    private readonly route: ActivatedRoute,
    private readonly courseApi: CourseApiService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.courseApi.getCourseById(id).subscribe((item) => {
      this.course = item;
    });
  }
}
