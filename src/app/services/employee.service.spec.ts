import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    { id: 1, name: 'John Doe', position: 'Developer', department: 'IT', salary: 5000 },
    { id: 2, name: 'Jane Smith', position: 'Manager', department: 'HR', salary: 6000 },
    { id: 3, name: 'Mark Taylor', position: 'Designer', department: 'UI/UX', salary: 4500 }
  ];

  constructor() { }

  getEmployees(): Observable<Employee[]> {
    return of(this.employees);
  }

  addEmployee(employee: Employee): Observable<Employee> {
    const newId = this.employees.length ? Math.max(...this.employees.map(e => e.id)) + 1 : 1;
    const newEmployee = { id: newId, ...employee };
    this.employees.push(newEmployee);
    return of(newEmployee);
  }

  updateEmployee(id: number, updatedEmployee: Employee): Observable<Employee> {
    const index = this.employees.findIndex(e => e.id === id);
    if (index > -1) {
      this.employees[index] = { id, ...updatedEmployee };
      return of(this.employees[index]);
    }
    return of(null as any);
  }

  deleteEmployee(id: number): Observable<void> {
    this.employees = this.employees.filter(e => e.id !== id);
    return of();
  }
}
