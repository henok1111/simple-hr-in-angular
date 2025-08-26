import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';
import { Employee } from '../models/employee.model';
import { Department } from '../models/department.model';
import { Company } from '../models/company.model';
import { Candidate } from '../models/candidate.model';
import { Salary } from '../models/salary.model';

@Injectable({
  providedIn: 'root'
})
export class InMemoryDataService implements InMemoryDbService {

  createDb() {
    const employees: Employee[] = [
      { id: 1, name: 'John Doe', position: 'Developer', department: 'IT', salary: 5000 },
      { id: 2, name: 'Jane Smith', position: 'Manager', department: 'HR', salary: 6000 },
      { id: 3, name: 'Mark Taylor', position: 'Designer', department: 'UI/UX', salary: 4500 }
    ];

    const departments: Department[] = [
      { id: 1, name: 'IT', description: 'Information Technology' },
      { id: 2, name: 'HR', description: 'Human Resources' },
      { id: 3, name: 'UI/UX', description: 'Design & UX' }
    ];

    const companies: Company[] = [
      { id: 1, name: 'TechCorp', description: 'Tech Company', location: '123 Main St' },
      { id: 2, name: 'HealthPlus', description: 'Healthcare Company', location: '456 Health Ave' },
      { id: 3, name: 'EduSoft', description: 'Education Software', location: '789 Education Rd' }
    ];

    const candidates: Candidate[] = [
      { id: 1, name: 'Alice Brown', position: 'Developer', appliedDepartment: 'IT', email: 'alice@example.com', phone: '123-456-7890' },
      { id: 2, name: 'Bob Green', position: 'Manager', appliedDepartment: 'HR', email: 'bob@example.com', phone: '987-654-3210' },
      { id: 3, name: 'Charlie White', position: 'Designer', appliedDepartment: 'UI/UX', email: 'charlie@example.com', phone: '555-555-5555' }
    ];

    const salaries: Salary[] = [
      { id: 1, departmentId: 1, month: 'August', year: 2025, amount: 5000 },
      { id: 2, departmentId: 2, month: 'August', year: 2025, amount: 6000 }
    ];

    return { employees, departments, companies, candidates, salaries };
  }

  // Generate new ID
  genId<T extends { id: number }>(collection: T[]): number {
    return collection.length > 0 ? Math.max(...collection.map(item => item.id)) + 1 : 1;
  }
}
