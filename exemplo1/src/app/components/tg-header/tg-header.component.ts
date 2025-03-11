import { Component } from '@angular/core';
import { TgHeaderTopComponent } from './tg-header-top/tg-header-top.component';
import { TgHeaderSubComponent } from './tg-header-sub/tg-header-sub.component';

@Component({
  selector: 'tg-header',
  standalone: true,
  imports: [
    TgHeaderTopComponent,
    TgHeaderSubComponent
  ],
  templateUrl: './tg-header.component.html',
  styleUrl: './tg-header.component.css'
})
export class TgHeaderComponent {

}
