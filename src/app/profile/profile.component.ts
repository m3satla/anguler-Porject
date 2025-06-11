import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UsersService } from '../users/users.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [UsersService]
})
export class ProfileComponent implements OnInit {
  user: any;

  constructor(private router: Router, private userService: UsersService) {}

  ngOnInit() {
    const user = sessionStorage.getItem('currentUser');
    if (!user) {
      console.log('🔄 משתמש לא מחובר, מפנה ללוגין...');
      this.router.navigate(['/profile/login']).then(success => {
        if (!success) {
          console.error('❌ שגיאה בהפניה ל־/profile/login');
        }
      });
    } else {
      this.user = JSON.parse(user);
    }
  }
}
