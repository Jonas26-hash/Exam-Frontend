import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app/app';
import { routes } from './app/app.routes';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

bootstrapApplication(AppComponent, {
  providers: [provideHttpClient(), provideRouter(routes)]
}).then(appRef => {
  const router = appRef.injector.get(Router);
  const enableTooltips = () => {
    // @ts-ignore
    const tooltipTriggerList = Array.from(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    // @ts-ignore
    tooltipTriggerList.forEach(el => new bootstrap.Tooltip(el));
  };
  enableTooltips();
  router.events.subscribe(() => setTimeout(enableTooltips));
});
