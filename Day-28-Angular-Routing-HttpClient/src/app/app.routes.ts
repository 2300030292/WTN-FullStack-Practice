import { Routes } from "@angular/router";
import { CoursesPageComponent } from "./pages/courses-page.component";
import { CourseDetailPageComponent } from "./pages/course-detail-page.component";

export const appRoutes: Routes = [
  { path: "", redirectTo: "courses", pathMatch: "full" },
  { path: "courses", component: CoursesPageComponent },
  { path: "courses/:id", component: CourseDetailPageComponent },
  { path: "**", redirectTo: "courses" }
];
