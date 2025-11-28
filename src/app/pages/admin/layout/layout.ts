import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule], // ✅ CommonModule + RouterModule
  templateUrl: './layout.html',
  styleUrls: ['./layout.css']
})
export class Layout {
  auth = inject(AuthService);

  async logout() {
    await this.auth.logout();
  }
}






