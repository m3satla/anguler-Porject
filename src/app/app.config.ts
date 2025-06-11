import { ApplicationConfig, Injectable, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, RouterStateSnapshot, TitleStrategy, RouterModule } from '@angular/router';
import { routes } from './app.routes';
import { Title } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // שימוש ב- provideHttpClient במקום HttpClientModule

@Injectable({ providedIn: 'root' })
export class TemplatePageTitleStrategy extends TitleStrategy {
  constructor(private readonly title: Title) {
    super();
  }

  override updateTitle(routerState: RouterStateSnapshot): void {
    const title = this.buildTitle(routerState);
    if (title !== undefined) {
      this.title.setTitle(`My App | ${title}`);
    }
  }
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    RouterModule, // השאר את RouterModule כפי שהיה
    provideHttpClient(), // עדכון ל- provideHttpClient במקום HttpClientModule
    { provide: TitleStrategy, useClass: TemplatePageTitleStrategy },
  ],
};
