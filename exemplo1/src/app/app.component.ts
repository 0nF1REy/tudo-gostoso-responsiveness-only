import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TgFooterComponent } from './components/tg-footer/tg-footer.component';
import { TgHeaderComponent } from './components/tg-header/tg-header.component';
import { TgAlertComponent } from './components/tg-alert/tg-alert.component';
import { TgCookieConsentComponent } from './components/tg-cookie-consent/tg-cookie-consent.component';
import { TgPulseAdvertisementComponent } from './components/tg-pulse-advertisement/tg-pulse-advertisement.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    TgHeaderComponent,
    TgFooterComponent,
    TgAlertComponent,
    TgCookieConsentComponent,
    TgPulseAdvertisementComponent,
  ],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'exemplo1';
}
