import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Salary } from '../models/salary.model';

@Injectable({
  providedIn: 'root'
})
export class SalaryService {

  private apiUrl = 'api/salaries'; // InMemory API endpoint

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // GET all salaries
  getSalaries(): Observable<Salary[]> {
    return this.http.get<Salary[]>(this.apiUrl);
  }

  // ADD salary
  addSalary(salary: Salary): Observable<Salary> {
    return this.http.post<Salary>(this.apiUrl, salary, this.httpOptions);
  }

  // UPDATE salary
  updateSalary(salary: Salary): Observable<Salary> {
    return this.http.put<Salary>(`${this.apiUrl}/${salary.id}`, salary, this.httpOptions);
  }

  // DELETE salary
  deleteSalary(id: number): Observable<Salary> {
    return this.http.delete<Salary>(`${this.apiUrl}/${id}`, this.httpOptions);
  }
}
