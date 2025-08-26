import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { EmployeeService } from '../../services/employee.service';
import { Employee } from '../../models/employee.model';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {

  employees: Employee[] = [];
  employeeForm!: FormGroup;
  isEditing: boolean = false;
  selectedEmployeeId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadEmployees();
  }

  // ✅ initialize reactive form
 // ✅ initialize reactive form
initForm(): void {
  this.employeeForm = this.fb.group({
    name: ['', Validators.required],
    position: ['', Validators.required],
    department: ['', Validators.required],
    salary: [null, [Validators.required, Validators.min(0)]], // 👈 added salary
  });
}


  // ✅ load employees
  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe(data => {
      this.employees = data;
    });
  }

  // ✅ add employee
  addEmployee(): void {
    if (this.employeeForm.valid) {
      this.employeeService.addEmployee(this.employeeForm.value).subscribe(() => {
        this.loadEmployees();   // reload after add
        this.employeeForm.reset();
        this.isEditing = false;
        this.selectedEmployeeId = null;
      });
    }
  }

  editEmployee(employee: Employee): void {
  this.isEditing = true;
  this.selectedEmployeeId = employee.id;
  this.employeeForm.patchValue({
    name: employee.name,
    position: employee.position,
    department: employee.department,
    salary: employee.salary   // 👈 added
  });
}

  // ✅ update employee
  updateEmployee(): void {
    if (this.employeeForm.valid && this.selectedEmployeeId !== null) {
      const updatedEmployee: Employee = {
        id: this.selectedEmployeeId,
        ...this.employeeForm.value
      };
      this.employeeService.updateEmployee(updatedEmployee).subscribe(() => {
        this.loadEmployees();   // reload after update
        this.cancelEdit();
      });
    }
  }

  // ✅ delete employee
  deleteEmployee(id: number): void {
    if (confirm('Are you sure you want to delete this employee?')) {
      this.employeeService.deleteEmployee(id).subscribe(() => {
        this.loadEmployees();   // reload after delete
      });
    }
  }

  // ✅ cancel editing
  cancelEdit(): void {
    this.isEditing = false;
    this.selectedEmployeeId = null;
    this.employeeForm.reset();
  }
}
