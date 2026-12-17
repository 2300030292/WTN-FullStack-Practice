export interface Student {
  id: number;
  name: string;
  department: string;
  marks: number;
  getGrade(): string;
}

export class Person {
  constructor(public readonly id: number, public name: string) {}

  describe(): string {
    return `${this.name} (ID: ${this.id})`;
  }
}

export class StudentRecord extends Person implements Student {
  constructor(
    id: number,
    name: string,
    public department: string,
    public marks: number
  ) {
    super(id, name);
  }

  getGrade(): string {
    if (this.marks >= 90) return "A+";
    if (this.marks >= 80) return "A";
    if (this.marks >= 70) return "B";
    return "C";
  }

  override describe(): string {
    return `${super.describe()} | Dept: ${this.department} | Marks: ${this.marks} | Grade: ${this.getGrade()}`;
  }
}

const roster: Student[] = [
  new StudentRecord(101, "Aarav Rao", "CSE", 92),
  new StudentRecord(102, "Diya Nair", "ECE", 85),
  new StudentRecord(103, "Karthik Reddy", "IT", 74)
];

for (const s of roster) {
  console.log((s as StudentRecord).describe ? (s as StudentRecord).describe() : `${s.name} - ${s.getGrade()}`);
}
