import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TgFooterComponent } from './components/tg-footer/tg-footer.component';
import { TgHeaderComponent } from './components/tg-header/tg-header.component';
import { TgAlertComponent } from './components/tg-alert/tg-alert.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TgHeaderComponent, TgFooterComponent, TgAlertComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'exemplo1';
}
