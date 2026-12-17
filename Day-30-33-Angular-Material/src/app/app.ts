import { Component } from "@angular/core";
import { MaterialDashboardComponent } from "./material-dashboard/material-dashboard.component";

@Component({
  selector: "app-root",
  standalone: true,
  imports: [MaterialDashboardComponent],
  template: `<app-material-dashboard />`
})
export class App {}
