import { Component } from '@angular/core';

@Component({
  selector: 'tg-footer',
  standalone: true,
  imports: [],
  templateUrl: './tg-footer.component.html',
  styleUrl: './tg-footer.component.css'
})
export class TgFooterComponent {
  readonly PATH: string = 'bi bi-';

  readonly ICONS_SOCIAL: { icon: string }[] = [
    { icon: 'bi bi-whatsapp'},
    { icon: 'instagram'},
    { icon: 'tiktok'},
    { icon: 'facebook'},
    { icon: 'pinterest'},
    { icon: 'youtube'},
    { icon: 'threads'},
    { icon: 'twitter'},

  ];
}
