import { Injectable } from "@angular/core";
import { BehaviorSubject, Observable } from "rxjs";

export interface StudentRecord {
  id: number;
  name: string;
  department: string;
  marks: number;
}

@Injectable({
  providedIn: "root"
})
export class StudentService {
  private readonly studentsSubject = new BehaviorSubject<StudentRecord[]>([
    { id: 101, name: "Aarav Rao", department: "CSE", marks: 93 },
    { id: 102, name: "Diya Nair", department: "ECE", marks: 85 },
    { id: 103, name: "Karthik Reddy", department: "IT", marks: 76 }
  ]);

  readonly students$: Observable<StudentRecord[]> = this.studentsSubject.asObservable();

  addStudent(name: string, department: string, marks: number): void {
    const current = this.studentsSubject.getValue();
    const nextId = current.length ? Math.max(...current.map((s) => s.id)) + 1 : 101;
    this.studentsSubject.next([...current, { id: nextId, name: name.trim(), department, marks }]);
  }

  removeStudent(id: number): void {
    this.studentsSubject.next(this.studentsSubject.getValue().filter((s) => s.id !== id));
  }
}
