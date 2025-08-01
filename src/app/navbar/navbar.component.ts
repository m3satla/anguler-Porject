import { Component, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { routes } from '../app.routes';
import { User } from '../users/user';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  currentUser: User | null = null;
  navRoutes: { path: string; title: string; requiresAdmin?: boolean }[] = [];
  logged: boolean = false;
  showNavbar: boolean = true;
userEmail: any|string;

  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.loadUserFromSession();
        this.getUserProfilePicture();
        this.checkNavbarVisibility();

      }
    });
  }

  ngOnInit(): void {
    this.loadUserFromSession();
    this.prepareNavRoutes();
    this.checkNavbarVisibility();
  }

  private loadUserFromSession(): void {
    const userData = sessionStorage.getItem('currentUser');
    if (!userData) {
      this.currentUser = null;
      this.logged = false;
      return;
    }
    const parsedUser = JSON.parse(userData) as any;
    const user = parsedUser.user ?? parsedUser;
    if (!user) {
      this.currentUser = null;
      this.logged = false;
      return;
    }
    console.log('🔄 משתמש מחובר:', user);
    this.currentUser = new User(
      user._id || '',
      user._username || '',
      user._email || '',
      user._firstName || '',
      user._lastName || '',
      user._role || '',
      new Date(user._dateOfBirth || Date.now()),
      user._password || '',
      user._gender || '',
      user._profilePicture || ''
    );
    this.logged = true;
  }

  private prepareNavRoutes(): void {
    this.navRoutes = routes
      .filter(route => route.data?.['nav'])
      .filter(route => {
        if (route.data?.['requiresAdmin']) {
          return this.currentUser?.getRole() === 'Admin';
        }
        return true;
      })
      .map(route => ({
        path: route.path || '',
        title: typeof route.title === 'string' ? route.title : 'Untitled',
        requiresAdmin: route.data?.['requiresAdmin']
      }));
  }

  private checkNavbarVisibility(): void {
    // בדיקה לפי הנתיב הנוכחי - מוציא את הנתיב הפעיל מהנתיב
    const currentRouteData = this.route.snapshot.firstChild?.data || this.route.snapshot.data;
    this.showNavbar = currentRouteData['showheader'] !== false;
  }

  themeChange(): void {
    document.body.classList.toggle('dark-theme');
  }

  logout(): void {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('loggedIn');
    this.currentUser = null;
    this.logged = false;
    this.router.navigate(['/home']).then(() => {
      window.location.reload();
    });
  }

  isAdmin(): boolean {
    return this.currentUser?.getRole() === 'Admin';
  }

  isLoggedIn(): boolean {
    return this.logged;
  }

  navigateTo(path: string): void {
    this.router.navigate([`/${path}`]);
  }

  trackByFn(index: number, item: { path: string; title: string; requiresAdmin?: boolean }): string {
    return item.path;
  }

  getLoginOrProfilePath(): string {
    return this.isLoggedIn() ? '/profile/userdetails' : '/profile/login';
  }

  getUserProfilePicture(): string {
    return this.currentUser?.getProfilePicture() || 'assets/profile/men.jpg';
  }

  onImageError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/profile/female.jpeg';
  }
}
