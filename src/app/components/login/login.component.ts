import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  loginError: string = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void { }

  onLogin(): void {
    const { username, password } = this.loginForm.value;

    // Dummy login logic
    if (username === 'admin' && password === 'admin123') {
      this.router.navigate(['/admin']); // Admin dashboard
    } else if (username === 'employee' && password === 'emp123') {
      this.router.navigate(['/employees']); // Employee page
    } else if (username === 'candidate' && password === 'cand123') {
      this.router.navigate(['/candidates']); // Candidate page
    } else {
      this.loginError = 'Invalid username or password';
    }
  }
}
