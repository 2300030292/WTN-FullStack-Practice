import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { MatToolbarModule } from "@angular/material/toolbar";
import { MatCardModule } from "@angular/material/card";
import { MatTableModule } from "@angular/material/table";
import { MatButtonModule } from "@angular/material/button";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";

export interface StudentRow {
  rollNo: string;
  name: string;
  track: string;
  score: number;
}

@Component({
  selector: "app-material-dashboard",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatToolbarModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  template: `
    <mat-toolbar color="primary">
      <span>Wipro TalentNext — Angular Material Lab</span>
    </mat-toolbar>

    <div style="padding: 16px; display: grid; gap: 16px;">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Enroll Student (Material Form Fields)</mat-card-title>
        </mat-card-header>
        <mat-card-content style="display: flex; flex-wrap: wrap; gap: 12px; align-items: center; margin-top: 12px;">
          <mat-form-field appearance="outline">
            <mat-label>Roll No</mat-label>
            <input matInput [(ngModel)]="rollNo" placeholder="STU-104" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Student Name</mat-label>
            <input matInput [(ngModel)]="name" placeholder="Ananya Rao" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Track</mat-label>
            <input matInput [(ngModel)]="track" placeholder="Angular & Spring" />
          </mat-form-field>

          <mat-form-field appearance="outline" style="width: 120px;">
            <mat-label>Score</mat-label>
            <input matInput type="number" [(ngModel)]="score" />
          </mat-form-field>

          <button mat-raised-button color="primary" type="button" (click)="addRow()">Add Row</button>
        </mat-card-content>
      </mat-card>

      <mat-card>
        <mat-card-header>
          <mat-card-title>Student Scores (MatTable)</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="rows" class="mat-elevation-z2" style="width: 100%;">
            <ng-container matColumnDef="rollNo">
              <th mat-header-cell *matHeaderCellDef>Roll No</th>
              <td mat-cell *matCellDef="let row">{{ row.rollNo }}</td>
            </ng-container>

            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let row">{{ row.name }}</td>
            </ng-container>

            <ng-container matColumnDef="track">
              <th mat-header-cell *matHeaderCellDef>Track</th>
              <td mat-cell *matCellDef="let row">{{ row.track }}</td>
            </ng-container>

            <ng-container matColumnDef="score">
              <th mat-header-cell *matHeaderCellDef>Score</th>
              <td mat-cell *matCellDef="let row">{{ row.score }}</td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class MaterialDashboardComponent {
  displayedColumns: string[] = ["rollNo", "name", "track", "score"];
  rows: StudentRow[] = [
    { rollNo: "STU-101", name: "Aarav Rao", track: "Microservices", score: 92 },
    { rollNo: "STU-102", name: "Diya Nair", track: "React & Node", score: 88 },
    { rollNo: "STU-103", name: "Karthik Reddy", track: "Angular UI", score: 84 }
  ];

  rollNo = "";
  name = "";
  track = "Angular UI";
  score = 90;

  addRow(): void {
    if (!this.rollNo.trim() || !this.name.trim()) return;
    this.rows = [
      ...this.rows,
      {
        rollNo: this.rollNo.trim().toUpperCase(),
        name: this.name.trim(),
        track: this.track.trim() || "Angular UI",
        score: Number(this.score) || 0
      }
    ];
    this.rollNo = "";
    this.name = "";
  }
}
