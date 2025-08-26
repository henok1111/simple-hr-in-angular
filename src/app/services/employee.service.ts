import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employees: Employee[] = [
    { id: 1, name: 'John Doe', position: 'Developer', department: 'IT', salary: 5000 },
    { id: 2, name: 'Jane Smith', position: 'Manager', department: 'HR', salary: 6000 },
    { id: 3, name: 'Mark Taylor', position: 'Designer', department: 'UI/UX', salary: 4500 }
  ];

  constructor() {}

  // GET all employees
  getEmployees(): Observable<Employee[]> {
    return of(this.employees);
  }

  // GET employee by ID
  getEmployee(id: number): Observable<Employee | undefined> {
    const employee = this.employees.find(emp => emp.id === id);
    return of(employee);
  }

  // ADD new employee
  addEmployee(employee: Employee): Observable<Employee> {
    const newId = this.employees.length > 0 ? Math.max(...this.employees.map(emp => emp.id)) + 1 : 1;
    const newEmployee = { ...employee, id: newId };
    this.employees.push(newEmployee);
    return of(newEmployee);
  }

  // UPDATE employee
  updateEmployee(updatedEmployee: Employee): Observable<Employee | undefined> {
    const index = this.employees.findIndex(emp => emp.id === updatedEmployee.id);
    if (index !== -1) {
      this.employees[index] = updatedEmployee;
      return of(updatedEmployee);
    }
    return of(undefined);
  }

  // DELETE employee
  deleteEmployee(id: number): Observable<boolean> {
    const index = this.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      this.employees.splice(index, 1);
      return of(true);
    }
    return of(false);
  }
}
