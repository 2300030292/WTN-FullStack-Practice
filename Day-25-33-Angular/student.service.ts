import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Student {
  studentId?: number;
  studentName: string;
  department: string;
  email: string;
  marks: number;
}

@Injectable({ providedIn: 'root' })
export class StudentService {
  private readonly apiUrl = 'http://localhost:8080/api/students';

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> { return this.http.get<Student[]>(this.apiUrl); }
  getStudentById(id: number): Observable<Student> { return this.http.get<Student>(`${this.apiUrl}/${id}`); }
  addStudent(s: Student): Observable<Student> { return this.http.post<Student>(this.apiUrl, s); }
  updateStudent(id: number, s: Student): Observable<Student> { return this.http.put<Student>(`${this.apiUrl}/${id}`, s); }
  deleteStudent(id: number): Observable<void> { return this.http.delete<void>(`${this.apiUrl}/${id}`); }
}
