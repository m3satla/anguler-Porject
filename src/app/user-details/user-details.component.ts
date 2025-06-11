import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { UsersService } from '../users/users.service';
import { User } from '../users/user';

@Component({
  selector: 'app-user-details',
  templateUrl: './user-details.component.html',
  styleUrls: ['./user-details.component.css'],
  standalone: true,
  imports: [CommonModule],
})
export class UserDetailsComponent implements OnInit {
  userDetails: User | null = null;

  constructor(private usersService: UsersService, private router: Router) {}

  ngOnInit(): void {
    const currentUser = sessionStorage.getItem('currentUser');
    console.log('📦 Current user from sessionStorage:', currentUser);

    if (!currentUser) {
      alert('❌ אין משתמש מחובר! מעביר לדף ההתחברות...');
      this.router.navigate(['/profile/login']);
      return;
    }

    let userData;
    try {
      userData = JSON.parse(currentUser);

      // תומך במבנים שונים, מוודא שיש אימייל
      const email = userData?._email;

      if (!email) {
        alert('❌ אימייל המשתמש חסר!');
        this.router.navigate(['/profile/login']);
        return;
      }
      this.userDetails = new User(
        userData._id,
        userData._username,
        userData._email,
        userData._firstName,
        userData._lastName,
        userData._role,
        new Date(userData._dateOfBirth),
        userData._password,
        userData._gender
      );
      if (userData.profilePicture) {
        this.userDetails.setProfilePicture(userData._profilePicture);
      }
      // משתמשים באימייל כפי שהוא, בלי encodeURIComponent

    } catch (error) {
      console.error('❌ שגיאה בפענוח הנתונים:', error);
      alert('❌ שגיאה בזיהוי המשתמש!');
      this.router.navigate(['/profile/login']);
      return;
    }
  }

  logout(): void {
    sessionStorage.removeItem('currentUser');
    console.log("🚪 המשתמש התנתק.");
    this.router.navigate(['/home']);
  }

  getUserProfilePicture(): string {
    return this.userDetails ? this.userDetails.getProfilePicture() : 'assets/profile/unknown.jpeg';
  }

  onImageError(event: Event): void {
    const imgElement = event.target as HTMLImageElement;

    if (imgElement.src.includes('assets/profile/')) {
      return;
    }

    console.error("⚠️ שגיאה בטעינת התמונה, מחליפים לברירת מחדל.");
    imgElement.src = 'assets/profile/unknown.jpeg';
  }

  deleteCurrentUser(): void {
    if (!this.userDetails) {
      alert('❌ אין משתמש מחובר למחיקה.');
      return;
    }

    const confirmed = confirm('האם אתה בטוח שברצונך למחוק את המשתמש שלך? פעולה זו בלתי הפיכה.');
    if (!confirmed) return;

    const email = this.userDetails.getEmail();

    this.usersService.deleteUser(email).subscribe({
      next: () => {
        alert('המשתמש נמחק בהצלחה.');
        this.logout();
      },
      error: (err: any) => {
        console.error('❌ שגיאה במחיקת המשתמש:', err);
        alert('❌ לא הצלחנו למחוק את המשתמש. נסה שוב מאוחר יותר.');
      }
    });
  }
}
