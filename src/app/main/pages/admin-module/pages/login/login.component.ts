import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AllServices } from 'src/app/services/allServices.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss'],
})
export class LoginComponent implements OnInit {
  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required]),
    password: new FormControl(null, [Validators.required]),
  });

  constructor(private allServices: AllServices) {}

  ngOnInit(): void {}

  login() {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) {
      return;
    }

    this.allServices.loginService
      .login({
        email: '' + this.loginForm.controls.email.value,
        password: '' + this.loginForm.controls.password.value,
      })
      .subscribe({
        next: () => {},
        error: (error) => {
          console.error(error);
          // this.allService.loadPageDisable();
        },
        complete: () => {
          this.allServices.router.navigateByUrl('/administration/dashboard');
        },
      });
  }
}
