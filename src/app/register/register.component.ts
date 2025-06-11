// register.component.ts
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UsersService } from '../users/users.service';

@Component({
  selector: 'app-register',
  standalone: true,
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css'],
  imports: [ReactiveFormsModule, RouterModule, CommonModule]
})
export class RegisterComponent {
  registerForm: FormGroup;
  selectedFile: File | null = null;
  passwordMismatch: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private usersService: UsersService
  ) {
    this.registerForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      rpassword: ['', Validators.required],
      gender: ['', Validators.required],
      dateOfBirth: ['', Validators.required]
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }

  onSubmit(): void {
    const { password, rpassword } = this.registerForm.value;

    if (password !== rpassword) {
      this.passwordMismatch = true;
      return;
    }
    this.passwordMismatch = false;

    if (this.registerForm.valid) {
      const formData = new FormData();
      formData.append('firstName', this.registerForm.value.firstName);
      formData.append('lastName', this.registerForm.value.lastName);
      formData.append('email', this.registerForm.value.email);
      formData.append('password', this.registerForm.value.password);
      formData.append('gender', this.registerForm.value.gender);
      formData.append('dateOfBirth', this.registerForm.value.dateOfBirth);

      if (this.selectedFile) {
        formData.append('profilePicture', this.selectedFile, this.selectedFile.name);
      }

      this.usersService.register(formData).subscribe({
        next: (res) => {
          alert('✅ ההרשמה בוצעה בהצלחה!');
          this.router.navigate(['/profile/login']);
        },
        error: (err) => {
          console.error('❌ שגיאה בהרשמה:', err);
          alert('❌ שגיאה בהרשמה. ייתכן שהאימייל כבר קיים.');
        }
      });
    }
  }
}
