import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Candidate } from '../models/candidate.model';

@Injectable({
  providedIn: 'root'
})
export class CandidateService {

  private apiUrl = 'api/candidates'; // in-memory API endpoint

  httpOptions = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' })
  };

  constructor(private http: HttpClient) {}

  // ✅ GET all candidates
  getCandidates(): Observable<Candidate[]> {
    return this.http.get<Candidate[]>(this.apiUrl);
  }

  // ✅ GET candidate by ID
  getCandidate(id: number): Observable<Candidate> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.get<Candidate>(url);
  }

  // ✅ ADD new candidate
  addCandidate(candidate: Candidate): Observable<Candidate> {
    return this.http.post<Candidate>(this.apiUrl, candidate, this.httpOptions);
  }

  // ✅ UPDATE candidate
  updateCandidate(candidate: Candidate): Observable<Candidate> {
    const url = `${this.apiUrl}/${candidate.id}`;
    return this.http.put<Candidate>(url, candidate, this.httpOptions);
  }

  // ✅ DELETE candidate
  deleteCandidate(id: number): Observable<Candidate> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<Candidate>(url, this.httpOptions);
  }
}
