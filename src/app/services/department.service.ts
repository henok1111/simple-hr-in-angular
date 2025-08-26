import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Department } from '../models/department.model';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl = 'api/departments'; // 👈 InMemory API endpoint

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // ✅ GET all departments
  getDepartments(): Observable<Department[]> {
    return this.http.get<Department[]>(this.apiUrl);
  }

  // ✅ GET department by ID
  getDepartment(id: number): Observable<Department> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Department>(url);
  }

  // ✅ ADD new department
  addDepartment(department: Department): Observable<Department> {
    return this.http.post<Department>(this.apiUrl, department, this.httpOptions);
  }

  // ✅ UPDATE department
  updateDepartment(department: Department): Observable<any> {
    return this.http.put(`${this.apiUrl}/${department.id}`, department, this.httpOptions);
  }

  // ✅ DELETE department
  deleteDepartment(id: number): Observable<any> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete(url, this.httpOptions);
  }
}

