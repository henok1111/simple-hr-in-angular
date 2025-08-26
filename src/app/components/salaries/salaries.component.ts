import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Department } from '../../models/department.model';
import { Salary } from '../../models/salary.model';
import { DepartmentService } from '../../services/department.service';
import { SalaryService } from '../../services/salary.service';

@Component({
  selector: 'app-salaries',
  templateUrl: './salaries.component.html',
  styleUrls: ['./salaries.component.css']
})
export class SalariesComponent implements OnInit {

  salaryForm!: FormGroup;
  departments: Department[] = [];
  salaries: Salary[] = [];
  isEditing: boolean = false;
  selectedSalaryId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private departmentService: DepartmentService,
    private salaryService: SalaryService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();
    this.loadSalaries();
  }

  initForm(): void {
    this.salaryForm = this.fb.group({
      departmentId: ['', Validators.required],
      month: ['', Validators.required],
      year: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(0)]]
    });
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe(data => {
      this.departments = data;
    });
  }

  loadSalaries(): void {
    this.salaryService.getSalaries().subscribe(data => {
      this.salaries = data;
    });
  }

  // This helper method is the key to solving the error
  getDepartmentName(departmentId: number): string {
    const department = this.departments.find(d => d.id === departmentId);
    return department ? department.name : 'Unknown Department';
  }

  onDepartmentChange(): void {
    const deptId = this.salaryForm.value.departmentId;
    const existingSalary = this.salaries.find(s => s.departmentId === +deptId);
    if (existingSalary) {
      this.salaryForm.patchValue({
        amount: existingSalary.amount,
        month: existingSalary.month,
        year: existingSalary.year
      });
      this.isEditing = true;
      this.selectedSalaryId = existingSalary.id;
    } else {
      this.salaryForm.patchValue({ amount: '', month: '', year: '' });
      this.isEditing = false;
      this.selectedSalaryId = null;
    }
  }

  saveSalary(): void {
    if (this.salaryForm.valid) {
      const formValue = this.salaryForm.value;
      if (this.isEditing && this.selectedSalaryId !== null) {
        const updatedSalary: Salary = {
          id: this.selectedSalaryId,
          departmentId: +formValue.departmentId,
          month: formValue.month,
          year: formValue.year,
          amount: +formValue.amount
        };
        this.salaryService.updateSalary(updatedSalary).subscribe(() => {
          this.loadSalaries();
          this.cancelEdit();
        });
      } else {
        const newSalary: Salary = {
          id: 0,
          departmentId: +formValue.departmentId,
          month: formValue.month,
          year: formValue.year,
          amount: +formValue.amount
        };
        this.salaryService.addSalary(newSalary).subscribe(() => {
          this.loadSalaries();
          this.salaryForm.reset();
        });
      }
    }
  }

  editSalary(salary: Salary): void {
    this.isEditing = true;
    this.selectedSalaryId = salary.id;
    this.salaryForm.patchValue({
      departmentId: salary.departmentId,
      month: salary.month,
      year: salary.year,
      amount: salary.amount
    });
  }

  deleteSalary(id: number): void {
    if (confirm('Are you sure you want to delete this salary?')) {
      this.salaryService.deleteSalary(id).subscribe(() => {
        this.loadSalaries();
      });
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedSalaryId = null;
    this.salaryForm.reset();
  }
}