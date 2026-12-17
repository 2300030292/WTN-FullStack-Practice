import { Injectable } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable, of } from "rxjs";
import { catchError } from "rxjs/operators";

export interface CourseItem {
  id: number;
  code: string;
  title: string;
  credits: number;
}

@Injectable({
  providedIn: "root"
})
export class CourseApiService {
  private readonly apiUrl = "http://localhost:8081/api/courses";
  private fallbackCourses: CourseItem[] = [
    { id: 1, code: "CS401", title: "Distributed Microservices", credits: 4 },
    { id: 2, code: "CS405", title: "Full-Stack Angular & Spring", credits: 4 },
    { id: 3, code: "CS410", title: "Cloud & Container Engineering", credits: 3 }
  ];

  constructor(private readonly http: HttpClient) {}

  getCourses(): Observable<CourseItem[]> {
    return this.http.get<CourseItem[]>(this.apiUrl).pipe(
      catchError(() => of(this.fallbackCourses))
    );
  }

  getCourseById(id: number): Observable<CourseItem | undefined> {
    return this.http.get<CourseItem>(`${this.apiUrl}/${id}`).pipe(
      catchError(() => of(this.fallbackCourses.find((c) => c.id === id)))
    );
  }

  addCourse(course: Omit<CourseItem, "id">): Observable<CourseItem> {
    const localItem: CourseItem = {
      id: this.fallbackCourses.length ? Math.max(...this.fallbackCourses.map((c) => c.id)) + 1 : 1,
      ...course
    };
    return this.http.post<CourseItem>(this.apiUrl, course).pipe(
      catchError(() => {
        this.fallbackCourses = [...this.fallbackCourses, localItem];
        return of(localItem);
      })
    );
  }
}
