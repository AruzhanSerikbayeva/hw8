import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router'; // ✅ добавили RouterModule
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // ✅ добавили RouterModule
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class SignupComponent {
  email = '';
  password = '';
  loading = false;
  errorMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  async onSubmit() {
    this.loading = true;
    this.errorMsg = '';

    try {
      await this.auth.signup(this.email, this.password);
      this.router.navigate(['/profile']);
    } catch (e: any) {
      this.errorMsg = e.message || 'Signup failed';
    }

    this.loading = false;
  }
}
