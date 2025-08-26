import { Component, OnInit } from '@angular/core';
import { Salary } from '../../models/salary.model';
import { HttpClient } from '@angular/common/http';
import { Employee } from '../../models/employee.model';
import { Candidate } from '../../models/candidate.model';
import { SalaryService } from '../../services/salary.service';
import { Chart } from 'chart.js';

@Component({
  selector: 'app-admin-home',
  templateUrl: './admin-home.component.html',
  styleUrls: ['./admin-home.component.css']
})
export class AdminHomeComponent implements OnInit {

  salaries: Salary[] = [];
  employees: Employee[] = [];
  candidates: Candidate[] = [];

  maxSalary: number = 0;
  minSalary: number = 0;

  constructor(
    private salaryService: SalaryService,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    // Load salaries
    this.salaryService.getSalaries().subscribe((data) => {
      this.salaries = data;

      if (this.salaries.length > 0) {
        this.maxSalary = Math.max(...this.salaries.map(s => s.amount));
        this.minSalary = Math.min(...this.salaries.map(s => s.amount));
        this.renderChart();
      }
    });

    // Load employees
    this.http.get<Employee[]>('api/employees').subscribe(data => {
      this.employees = data.sort((a, b) => a.position.localeCompare(b.position));
    });

    // Load candidates
    this.http.get<Candidate[]>('api/candidates').subscribe(data => {
      this.candidates = data;
    });
  }

  // Chart for salary distribution
  renderChart(): void {
    const ctx = document.getElementById('salaryChart') as HTMLCanvasElement;

    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: this.salaries.map((s, i) => `Salary ${i + 1}`),
          datasets: [{
            label: 'Salary Amounts',
            data: this.salaries.map(s => s.amount),
            backgroundColor: 'rgba(54, 162, 235, 0.6)',
            borderColor: 'rgba(54, 162, 235, 1)',
            borderWidth: 1
          }]
        },
        options: {
          responsive: true,
          scales: {
            yAxes: [{
              ticks: { beginAtZero: true }
            }]
          }
        }
      });
    }
  }

  get employeeCount(): number {
    return this.employees.length;
  }

  get candidateCount(): number {
    return this.candidates.length;
  }
}
