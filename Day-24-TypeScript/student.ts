export interface Identifiable {
  id: number;
}

export class Person implements Identifiable {
  constructor(public id: number, public name: string, public email: string) {}
  getSummary(): string {
    return `${this.id}: ${this.name} (${this.email})`;
  }
}

export class Student extends Person {
  constructor(
    id: number,
    name: string,
    email: string,
    public department: string,
    public marks: number
  ) {
    super(id, name, email);
  }

  getResult(): string {
    return this.marks >= 40 ? "PASS" : "FAIL";
  }
}

const students: Student[] = [
  new Student(1, "Aarav Rao", "aarav@example.com", "CSE", 91.5),
  new Student(2, "Diya Nair", "diya@example.com", "ECE", 86.0)
];

students.forEach((s) => console.log(`${s.getSummary()} - ${s.department} - ${s.marks} (${s.getResult()})`));
