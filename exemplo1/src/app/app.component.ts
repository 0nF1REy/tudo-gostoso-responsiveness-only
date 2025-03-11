import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TgFooterComponent } from './components/tg-footer/tg-footer.component';
import { TgHeaderComponent } from './components/tg-header/tg-header.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    TgHeaderComponent,
    TgFooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'exemplo1';
}
