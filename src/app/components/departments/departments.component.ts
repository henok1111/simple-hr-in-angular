import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DepartmentService } from '../../services/department.service';
import { Department } from '../../models/department.model';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent implements OnInit {

  departments: Department[] = [];
  departmentForm!: FormGroup;
  isEditing: boolean = false;
  selectedDepartmentId: number | null = null;

  constructor(private fb: FormBuilder, private departmentService: DepartmentService) {}

  ngOnInit(): void {
    this.initForm();
    this.loadDepartments();
  }

  initForm(): void {
    this.departmentForm = this.fb.group({
      name: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  loadDepartments(): void {
    this.departmentService.getDepartments().subscribe(data => this.departments = data);
  }

  addDepartment(): void {
    if (this.departmentForm.valid) {
      this.departmentService.addDepartment(this.departmentForm.value).subscribe(() => {
        this.loadDepartments();
        this.departmentForm.reset();
      });
    }
  }

  editDepartment(dept: Department): void {
    this.isEditing = true;
    this.selectedDepartmentId = dept.id;
    this.departmentForm.patchValue({
      name: dept.name,
      description: dept.description
    });
  }

  updateDepartment(): void {
    if (this.departmentForm.valid && this.selectedDepartmentId !== null) {
      const updatedDepartment: Department = {
        id: this.selectedDepartmentId,
        ...this.departmentForm.value
      };
      this.departmentService.updateDepartment(updatedDepartment).subscribe(() => {
        this.loadDepartments();
        this.cancelEdit();
      });
    }
  }

  deleteDepartment(id: number): void {
    if (confirm('Are you sure you want to delete this department?')) {
      this.departmentService.deleteDepartment(id).subscribe(() => this.loadDepartments());
    }
  }

  cancelEdit(): void {
    this.isEditing = false;
    this.selectedDepartmentId = null;
    this.departmentForm.reset();
  }
}
