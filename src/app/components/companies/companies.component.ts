import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CompanyService } from '../../services/company.service';
import { Company } from '../../models/company.model';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.css']
})
export class CompaniesComponent implements OnInit {

  companies: Company[] = [];
  companyForm!: FormGroup;
  isEditing: boolean = false;
  selectedCompanyId: number | null = null;

  constructor(private fb: FormBuilder, private companyService: CompanyService) { }

  ngOnInit(): void {
    this.initForm();
    this.loadCompanies();
  }

  initForm(): void {
    this.companyForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required],
      location: ['', Validators.required]
    });
  }

  loadCompanies(): void {
    this.companyService.getCompanies().subscribe(data => this.companies = data);
  }

  addCompany(): void {
    if (this.companyForm.valid) {
      this.companyService.addCompany(this.companyForm.value).subscribe(() => {
        this.loadCompanies();
        this.companyForm.reset();
      });
    }
  }

  editCompany(company: Company): void {
    this.isEditing = true;
    this.selectedCompanyId = company.id;
    this.companyForm.patchValue({
      name: company.name,
      description: company.description,
      location: company.location
    });
  }

  updateCompany(): void {
    if (this.companyForm.valid && this.selectedCompanyId !== null) {
      const updatedCompany: Company = {
        id: this.selectedCompanyId,
        ...this.companyForm.value
      };
      this.companyService.updateCompany(updatedCompany).subscribe(() => {
        this.loadCompanies();
        this.cancelEdit();
      });
    }
  }

  deleteCompany(id: number): void {
    if (confirm('Are you sure you want to delete this company?')) {
      this.companyService.deleteCompany(id).subscribe(() => this.loadCompanies());
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedCompanyId = null;
    this.companyForm.reset();
  }
}
