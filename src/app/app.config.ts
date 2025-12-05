import { ApplicationConfig, provideBrowserGlobalErrorListeners, NgModule } from '@angular/core';
import { provideRouter } from '@angular/router';
import { BrowserAnimationsModule, provideAnimations } from '@angular/platform-browser/animations';
import { routes } from './app.routes';
import { provideClientHydration, withEventReplay, BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideHttpClient(),
    provideToastr(),
    provideAnimations(),
    provideRouter(routes), provideClientHydration(withEventReplay())
  ]
};


@NgModule({
  imports: [BrowserModule, BrowserAnimationsModule],
  providers: [],
    
})
export class AppModule { }
