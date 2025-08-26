import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CandidateService } from '../../services/candidate.service';
import { Candidate } from '../../models/candidate.model';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.css']
})
export class CandidatesComponent implements OnInit {

  candidates: Candidate[] = [];
  candidateForm!: FormGroup;
  isEditing: boolean = false;
  selectedCandidateId: number | null = null;

  constructor(private fb: FormBuilder, private candidateService: CandidateService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCandidates();
  }

  initForm(): void {
    this.candidateForm = this.fb.group({
      name: ['', Validators.required],
      position: ['', Validators.required],
      appliedDepartment: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', Validators.required]
    });
  }

  loadCandidates(): void {
    this.candidateService.getCandidates().subscribe(data => this.candidates = data);
  }

  addCandidate(): void {
    if (this.candidateForm.valid) {
      this.candidateService.addCandidate(this.candidateForm.value).subscribe(() => {
        this.loadCandidates();
        this.candidateForm.reset();
      });
    }
  }

  editCandidate(candidate: Candidate): void {
    this.isEditing = true;
    this.selectedCandidateId = candidate.id;
    this.candidateForm.patchValue(candidate);
  }

  updateCandidate(): void {
    if (this.candidateForm.valid && this.selectedCandidateId !== null) {
      const updatedCandidate: Candidate = { id: this.selectedCandidateId, ...this.candidateForm.value };
      this.candidateService.updateCandidate(updatedCandidate).subscribe(() => {
        this.loadCandidates();
        this.cancelEdit();
      });
    }
  }

  deleteCandidate(id: number): void {
    if (confirm('Are you sure you want to delete this candidate?')) {
      this.candidateService.deleteCandidate(id).subscribe(() => this.loadCandidates());
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedCandidateId = null;
    this.candidateForm.reset();
  }
}
