import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'tg-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tg-footer.component.html',
  styleUrl: './tg-footer.component.css',
})
export class TgFooterComponent {
  readonly LOGO_SOCIAL_ITEMS: {}[] = [
    'whatsapp',
    'instagram',
    'tiktok',
    'facebook',
    'pinterest',
    'youtube',
    'threads',
    'twitter-x'
  ];
}
